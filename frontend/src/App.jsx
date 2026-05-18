import { Routes, Route } from 'react-router-dom'
import AppLayout from './layouts/AppLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import SortingVisualizerPage from './pages/SortingVisualizerPage.jsx'
import GraphVisualizerPage from './pages/GraphVisualizerPage.jsx'
import TreeVisualizerPage from './pages/TreeVisualizerPage.jsx'
import LinkedListPage from './pages/LinkedListPage.jsx'
import StackQueuePage from './pages/StackQueuePage.jsx'
import LearningHubPage from './pages/LearningHubPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/sorting" element={<SortingVisualizerPage />} />
        <Route path="/graph" element={<GraphVisualizerPage />} />
        <Route path="/tree" element={<TreeVisualizerPage />} />
        <Route path="/linked-list" element={<LinkedListPage />} />
        <Route path="/stack-queue" element={<StackQueuePage />} />
        <Route path="/learning" element={<LearningHubPage />} />
      </Route>
    </Routes>
  )
}

export default App
