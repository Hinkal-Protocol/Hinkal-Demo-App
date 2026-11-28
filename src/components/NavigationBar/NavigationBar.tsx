import { Dispatch, SetStateAction, useMemo } from "react";
import { AppTab } from "../../types";
import { TabButton } from "./TabButton";
import { useAppContext } from "../../AppContext";
import { isTronLike } from "../../constants/tron-chain.constants";

interface NavigationBarProps {
  activeTab: AppTab;
  setActiveTab: Dispatch<SetStateAction<AppTab>>;
}

const buttonClassName = "flex-none";

export const NavigationBar = ({
  activeTab,
  setActiveTab,
}: NavigationBarProps) => {
  const { hinkal, chainId } = useAppContext();
  const swapDisabled = useMemo(
    () => !!chainId && isTronLike(chainId),
    [chainId],
  );
  const receiveDisabled = useMemo(
    () => !chainId || !hinkal || !hinkal.isReceiveVaultSupported(chainId),
    [hinkal, chainId],
  );
  return (
    <div className="mt-[4%] xl:flex h-14 mb-4 text-[16px] font-semibold border-b border-hinkal-blue-200 block relative">
      <div className="flex xl:h-full h-auto xl:py-0 py-2 w-full items-end gap-x-4 overflow-x-auto">
        <div className={buttonClassName}>
          <TabButton
            isActive={activeTab === AppTab.Deposit}
            title="Deposit"
            onClick={() => setActiveTab(AppTab.Deposit)}
          />
        </div>
        <div className={buttonClassName}>
          <TabButton
            isActive={activeTab === AppTab.Transfer}
            title="Transfer"
            onClick={() => setActiveTab(AppTab.Transfer)}
          />
        </div>
        <div className={buttonClassName}>
          <TabButton
            isActive={activeTab === AppTab.Withdraw}
            title="Withdraw"
            onClick={() => setActiveTab(AppTab.Withdraw)}
          />
        </div>
        <div className={buttonClassName}>
          <TabButton
            isActive={activeTab === AppTab.Swap}
            title="Swap"
            onClick={() => setActiveTab(AppTab.Swap)}
            disabled={swapDisabled}
            disabledTooltip="Swap not available on Tron"
          />
        </div>
        {
          <div className={buttonClassName}>
            <TabButton
              isActive={activeTab === AppTab.MultiSend}
              title="Multi Send"
              onClick={() => setActiveTab(AppTab.MultiSend)}
            />
          </div>
        }
        <div className={buttonClassName}>
          <TabButton
            isActive={activeTab === AppTab.Bridge}
            title="Bridge"
            onClick={() => setActiveTab(AppTab.Bridge)}
          />
        </div>
        <div className={buttonClassName}>
          <TabButton
            isActive={activeTab === AppTab.Recover}
            title="Recover"
            onClick={() => setActiveTab(AppTab.Recover)}
          />
        </div>
        <div className={buttonClassName}>
          <TabButton
            isActive={activeTab === AppTab.Receive}
            title="Receive"
            onClick={() => setActiveTab(AppTab.Receive)}
            disabled={receiveDisabled}
            disabledTooltip="Receive address not available on this network"
          />
        </div>
        <div className={buttonClassName}>
          <TabButton
            isActive={activeTab === AppTab.PrivateBridge}
            title="Private Bridge"
            onClick={() => setActiveTab(AppTab.PrivateBridge)}
          />
        </div>
        <div className={buttonClassName}>
          <TabButton
            isActive={activeTab === AppTab.DepositAddress}
            title="Deposit Address"
            onClick={() => setActiveTab(AppTab.DepositAddress)}
          />
        </div>
      </div>
    </div>
  );
};
