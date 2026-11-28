import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { NavigationBar } from "./components/NavigationBar";
import { BalanceSummary } from "./components/BalanceSummary";
import { Deposit } from "./pages/Deposit";
import { AppTab } from "./types";
import "./App.css";
import { Swap } from "./pages/Swap";
import { Withdraw } from "./pages/Withdraw";
import { Transfer } from "./pages/Transfer";
import { MultiSend } from "./pages/MultiSend";
import { Receive } from "./pages/Receive";
import { Bridge } from "./pages/Bridge";
import { Recover } from "./pages/Recover";
import { PrivateBridge } from "./pages/PrivateBridge";
import { DepositAddress } from "./pages/DepositAddress";

const App = () => {
  const [activeTab, setActiveTab] = useState(AppTab.Deposit);
  return (
    <div className="bg-bgColor h-screen font-generalSans">
      <div className="bg-bgColor flex flex-col min-h-screen">
        <Header />
        <div className={"flex flex-col justify-between grow"}>
          <main
            className={"flex justify-center md:gap-x-[9%] flex-col md:flex-row"}
          >
            <section className="bg-modalBgColor rounded-xl w-[87%] md:w-[40%] min-w-[300px] md:mt-[120px] md:h-fit mx-auto md:mx-0 md:mb-20 pt-2">
              <BalanceSummary />
              <NavigationBar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
              {activeTab === AppTab.Deposit && <Deposit />}
              {activeTab === AppTab.Transfer && <Transfer />}
              {activeTab === AppTab.Withdraw && <Withdraw />}
              {activeTab === AppTab.Swap && <Swap />}
              {activeTab === AppTab.MultiSend && <MultiSend />}
              {activeTab === AppTab.Receive && <Receive />}
              {activeTab === AppTab.Bridge && <Bridge />}
              {activeTab === AppTab.Recover && <Recover />}
              {activeTab === AppTab.PrivateBridge && <PrivateBridge />}
              {activeTab === AppTab.DepositAddress && <DepositAddress />}
            </section>
          </main>
          <Footer />
        </div>
      </div>
      <Toaster />
    </div>
  );
};

export default App;
