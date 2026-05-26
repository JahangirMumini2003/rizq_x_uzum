/* app.jsx — mount root */
/* global React, ReactDOM, Header, Hero, Problem, Solution, HowItWorks, Benefits, Audiences, BankPartner, Halal, Integrations, Cases, FAQ, Connect, Footer */

function App() {
  return (
    <React.Fragment>
      <Header/>
      <main>
        <Hero/>
        <Problem/>
        <Solution/>
        <HowItWorks/>
        <Benefits/>
        <Audiences/>
        <BankPartner/>
        <Halal/>
        <Integrations/>
        <Cases/>
        <FAQ/>
        <Connect/>
      </main>
      <Footer/>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
