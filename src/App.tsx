
import { BrowserRouter,Routes,Route } from "react-router-dom"
import EnterEmailPage from "./pages/VerifyEmail"
import EnterOtpPage from "./pages/verifyOtp"
import RegistrationPage from "./pages/register"
import ThankYouPage from "./pages/ThankyouPage"
function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route index Component={EnterEmailPage}/>
        <Route path="verify-otp" Component={EnterOtpPage}/>
        <Route path="register" Component={RegistrationPage}/>
        <Route path="thankyou" Component={ThankYouPage}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
