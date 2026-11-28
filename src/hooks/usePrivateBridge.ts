import { useState, useCallback } from "react";
import { Hinkal } from "@hinkal/common";
import { useAppContext } from "../AppContext";
import { waitForTransaction } from "../utils/waitForTransaction";
import { receiveVaultNetworkOf } from "../utils/receiveVaultNetwork";
import { Token } from "../types";

export type PrivateBridgeResult = Awaited<
  ReturnType<Hinkal<unknown>["bridgePrivateToPrivate"]>
>;

type UsePrivateBridgeOptions = {
  onError?: (error: Error) => void;
  onSuccess?: (result: PrivateBridgeResult, destinationToken: Token) => void;
};

export const usePrivateBridge = ({
  onError,
  onSuccess,
}: UsePrivateBridgeOptions = {}) => {
  const { hinkal, dataLoaded, chainId } = useAppContext();
  const [isProcessing, setIsProcessing] = useState(false);

  const bridge = useCallback(
    async (
      token: Token,
      destinationToken: Token,
      amount: string,
      recipientAddress?: string,
      slippagePercent?: number,
    ) => {
      try {
        setIsProcessing(true);

        if (!dataLoaded || !hinkal || !chainId)
          throw new Error("Hinkal not initialized");
        if (token.chainId !== chainId)
          throw new Error("Selected token does not belong to the active chain");
        if (!amount || parseFloat(amount) <= 0)
          throw new Error("Invalid amount");

        // Same vault network (e.g. EVM→EVM): SDK can create the caller's own
        // deposit address. Across networks (EVM→Solana/Tron) a recipient vault
        // address is required.
        const needsRecipient =
          receiveVaultNetworkOf(chainId) !==
          receiveVaultNetworkOf(destinationToken.chainId);
        if (needsRecipient && !recipientAddress) {
          throw new Error(
            "Deposit address required when bridging to a different network type",
          );
        }

        // The SDK takes slippage as a decimal (1% → 0.01).
        const result = await hinkal.bridgePrivateToPrivate(
          chainId,
          token.erc20TokenAddress,
          destinationToken.chainId,
          destinationToken.erc20TokenAddress,
          amount,
          recipientAddress,
          slippagePercent === undefined ? undefined : slippagePercent / 100,
        );

        await waitForTransaction(chainId, result.sourceTxHash);

        onSuccess?.(result, destinationToken);
      } catch (err) {
        console.error("hinkal.bridgePrivateToPrivate failed:", err);
        const error = err instanceof Error ? err : new Error("Bridge failed");
        onError?.(error);
      } finally {
        setIsProcessing(false);
      }
    },
    [hinkal, dataLoaded, chainId, onError, onSuccess],
  );

  return { bridge, isProcessing };
};
