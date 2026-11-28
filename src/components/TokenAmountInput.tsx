import { Listbox, Transition } from "@headlessui/react";
import { ethers } from "ethers";
import {
  Fragment,
  SetStateAction,
  useEffect,
  useMemo,
  useState,
} from "react";
import VectorDown from "../assets/VectorDown.svg";
import { useAppContext } from "../AppContext";
import {
  getShieldedBalance,
  getShieldedBalanceWei,
} from "../utils/balance.utils";
import { Token } from "../types";
import { getAmountInToken } from "../utils/amount.utils";
import { zeroAddress } from "../constants";
import {
  getErc20Balance,
  getNativeBalance,
} from "../utils/wallet-balance.utils";
import { getSolanaPublicBalance } from "../utils/getSolanaPublicBalance";
import { isSolanaLike } from "../constants/solana-chain.constants";

interface TokenAmountInputInterface {
  buttonWrapperStyles?: string;
  tokenAmount: string;
  setTokenAmount: (param: SetStateAction<string>) => void;
  selectedToken: Token | undefined;
  setSelectedToken: (param: SetStateAction<Token | undefined>) => void;
  withShieldedBalance?: boolean;
  withWalletBalance?: boolean;
}

export const TokenAmountInput = ({
  buttonWrapperStyles,
  tokenAmount,
  setTokenAmount,
  selectedToken,
  setSelectedToken,
  withShieldedBalance = false,
  withWalletBalance = false,
}: TokenAmountInputInterface) => {
  const { erc20List, dataLoaded, chainBalances, walletAddress, chainId } =
    useAppContext();
  const [walletBalanceDisplay, setWalletBalanceDisplay] = useState<
    string | null
  >(null);

  useEffect(() => {
    if (erc20List.length === 0) return;
    if (selectedToken && selectedToken.chainId === chainId) return;
    setSelectedToken(erc20List[0]);
  }, [erc20List, setSelectedToken, selectedToken, chainId]);

  const isNative =
    selectedToken?.erc20TokenAddress.toLowerCase() === zeroAddress;

  useEffect(() => {
    if (!withWalletBalance) return;
    let cancelled = false;

    const loadBalance = async () => {
      if (!walletAddress || !selectedToken || !chainId) {
        setWalletBalanceDisplay(null);
        return;
      }
      try {
        const balance = isSolanaLike(chainId)
          ? await getSolanaPublicBalance(
              walletAddress,
              selectedToken.erc20TokenAddress,
            )
          : isNative
          ? await getNativeBalance(chainId, walletAddress)
          : await getErc20Balance(
              chainId,
              selectedToken.erc20TokenAddress,
              walletAddress,
            );
        if (balance === null) throw new Error("Balance unavailable");
        if (!cancelled) {
          setWalletBalanceDisplay(
            `${Number(
              ethers.formatUnits(balance, selectedToken.decimals),
            ).toFixed(4)} ${selectedToken.symbol}`,
          );
        }
      } catch {
        if (!cancelled) setWalletBalanceDisplay(null);
      }
    };

    loadBalance();
    return () => {
      cancelled = true;
    };
  }, [
    withWalletBalance,
    walletAddress,
    selectedToken,
    chainId,
    isNative,
    chainBalances,
  ]);

  const shieldedBalanceDisplay = useMemo(() => {
    if (!selectedToken) return null;
    const wei = getShieldedBalanceWei(chainBalances, selectedToken);
    if (wei <= 0n) return null;
    return `${Number(getAmountInToken(selectedToken, wei)).toFixed(4)} ${
      selectedToken.symbol
    }`;
  }, [chainBalances, selectedToken]);

  const setTokenAmountHandler = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const regExp = /^[0-9]*[.]?[0-9]*$/;
    if (regExp.test(event.target.value)) {
      setTokenAmount(event.target.value);
    }
  };

  const renderOptionBalance = (token: Token) => {
    const balanceWei = getShieldedBalanceWei(chainBalances, token);
    if (balanceWei <= 0n) return null;
    const amount = Number(getAmountInToken(token, balanceWei));
    const balance = getShieldedBalance(chainBalances, token);
    const dollarValue = balance ? Number(balance.usdValue) : 0;
    return (
      <span className="ml-auto mr-3 flex flex-col items-end">
        <span className="text-[12px] text-white">{amount.toFixed(4)}</span>
        <span className="text-[11px] text-white/70">
          ${dollarValue.toFixed(2)}
        </span>
      </span>
    );
  };

  return (
    <div className="flex flex-col item-center justify-center">
      {withWalletBalance ? (
        <div className="flex justify-between items-center pl-[5%] pr-[5%]">
          <label className="text-white text-[14px] font-[300]">Token</label>
          {walletBalanceDisplay && (
            <span className="text-hinkal-gray-100 text-[12px]">
              Wallet: {walletBalanceDisplay}
            </span>
          )}
        </div>
      ) : withShieldedBalance ? (
        <div className="flex justify-between items-center pl-[5%] pr-[5%]">
          <label className="text-white text-[14px] font-[300]">Token</label>
          {shieldedBalanceDisplay && (
            <span className="text-hinkal-gray-100 text-[12px]">
              Balance: {shieldedBalanceDisplay}
            </span>
          )}
        </div>
      ) : (
        <label className="text-white pl-[5%] text-[14px] font-[300]">
          Token
        </label>
      )}
      <div
        className={`flex justify-center mt-1 mb-8 ${buttonWrapperStyles} w-[90%] mx-auto relative`}
      >
        <Listbox
          disabled={false}
          value={selectedToken}
          onChange={setSelectedToken}
          as="div"
          className="flex flex-col relative w-[50%] min-[375px]:w-[40%] lg:w-[35%]"
        >
          {({ open }) => (
            <>
              <Listbox.Button
                className={`h-10 px-2 md:px-0 hover:bg-hinkal-gray-300/50 transition-all duration-300 text-white bg-hinkal-blue-900 rounded-l-lg ${
                  open ? "rounded-l-[0px] rounded-tl-lg" : ""
                } outline-none flex items-center justify-center gap-x-2 w-full cursor-pointer`}
              >
                {selectedToken ? (
                  <>
                    {selectedToken.logoURI && (
                      <img
                        src={selectedToken.logoURI}
                        alt={selectedToken.symbol}
                        className="w-[26px]"
                      />
                    )}
                    <span>{selectedToken.symbol}</span>
                  </>
                ) : (
                  <span className="text-hinkal-gray-100 text-sm">
                    {dataLoaded ? "Select token" : "Connect to select"}
                  </span>
                )}
                {!open ? (
                  <VectorDown />
                ) : (
                  <div className="rotate-180">
                    <VectorDown />
                  </div>
                )}
              </Listbox.Button>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="opacity-0 -translate-y-2"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-100"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 -translate-y-2"
              >
                <Listbox.Options className="absolute w-[200px] max-w-[80vw] top-10 text-white flex flex-col bg-hinkal-blue-900 rounded-b-lg z-20 max-h-80 overflow-y-auto">
                  {erc20List.length === 0 ? (
                    <div className="py-3 text-center text-sm text-hinkal-gray-100">
                      No tokens available
                    </div>
                  ) : (
                    erc20List.map((token, index) => (
                      <Listbox.Option
                        key={token.name + token.erc20TokenAddress}
                        value={token}
                        className={`cursor-pointer hover:bg-hinkal-gray-300/50 transition-all duration-300 py-2 flex items-center gap-x-2 pl-[8px] ${
                          token?.name === selectedToken?.name
                            ? "bg-hinkal-gray-300/50"
                            : ""
                        } ${
                          index === erc20List.length - 1 ? " rounded-b-lg" : ""
                        }  `}
                      >
                        {token.logoURI && (
                          <img
                            src={token.logoURI}
                            alt="tokenIcon"
                            className="w-[26px]"
                          />
                        )}
                        <span>{token.symbol}</span>
                        {token && renderOptionBalance(token)}
                      </Listbox.Option>
                    ))
                  )}
                </Listbox.Options>
              </Transition>
            </>
          )}
        </Listbox>
        <input
          autoComplete="off"
          type="text"
          id="totalAmount"
          placeholder="Token amount"
          className="bg-hinkal-blue-900 h-10 w-[50%] min-[375px]:w-[60%] lg:w-[65%] text-white text-[14px] rounded-r-lg pl-[15px] outline-none"
          disabled={false}
          onChange={(event) => setTokenAmountHandler(event)}
          value={tokenAmount}
        />
      </div>
    </div>
  );
};
