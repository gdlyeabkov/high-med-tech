import './App.css'
import Layout from '~/pages/Layout'
import NotePage from '~/pages/NotePage'
import ThreeDPage from '~/pages/ThreeDPage'
import { routes } from '~/routes'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Navigate replace to={routes.note} />} />
      <Route element={<Layout />}>
        <Route
          index
          path={routes.note}
          element={<NotePage />} />
        <Route path={routes.three_d} element={<ThreeDPage />} />
      </Route>
    </Routes>
  </Router>
)

export default App
