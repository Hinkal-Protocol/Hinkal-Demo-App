export enum AppTab {
  Deposit,
  Transfer,
  Withdraw,
  Swap,
  MultiSend,
  Receive,
  Bridge,
  Recover,
  PrivateBridge,
  DepositAddress,
}

export type Network = {
  chainId: number;
  name: string;
  fetchRpcUrl: string;
};

export enum ScheduleDelayOption {
  INSTANTLY = "Instantly",
  FIFTEEN_MINUTES = "15m",
  THIRTY_MINUTES = "30m",
  ONE_HOUR = "1hr",
  TWENTY_FOUR_HOURS = "24hrs",
}

export type Token = {
  chainId: number;
  erc20TokenAddress: string;
  name: string;
  symbol: string;
  decimals: number;
  logoURI?: string;
};

export type SolanaTransactionParams = {
  mintFrom?: string;
  mintTo?: string;
  recipient?: string;
  nullifierCount?: number;
  rootInsertCount?: number;
};
