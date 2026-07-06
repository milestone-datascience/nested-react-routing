
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'


createRoot(document.getElementById('root')).render(
  // WEB API history
  //   Core Components

  // BrowserRouter: The parent component that enables HTML5 history API, allowing for navigation without page reloads.It should wrap the entire application(<BrowserRouter><App /></BrowserRouter>).

  // Routes: Acts as a container for all individual Route components.It efficiently scans all child Route components to find the best match for the current URL.

  // Route: Defines the mapping of a specific URL path to a React component.Key props include path(URL path) and element(Component to render).
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
