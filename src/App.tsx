import AuthProvider from "./context/AuthContext"
import Login from "./component/auth/Login"
import { BrowserRouter, Route, Routes } from "react-router"
import PublicRoute from "./component/PublicRoute"
import ProtectedRoute from "./component/ProtectedRoute"
import Register from "./component/auth/Register"
import Layout from "./Layout"
import MyThemeProvider from './context/ThemeContext';
import Products from "./component/Products"


function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
        <MyThemeProvider>
          <Layout>
            <Routes>
              <Route path="/login" element={
                <PublicRoute>
                  <Login/>
                </PublicRoute>
                } />
              <Route path="/register" element={
                <PublicRoute>
                  <Register/>
                </PublicRoute>
                } />
              <Route path="/*" element={
                <ProtectedRoute>
                  <Routes>
                    <Route path="/products" element={
                      <Products/>
                    } />
                  </Routes>
                </ProtectedRoute>
              } />
            </Routes>
          </Layout>
        </MyThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
