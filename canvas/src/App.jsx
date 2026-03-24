import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from 'react';
import Sidebar from './components/Sidebar';
import ArtifactsView from './components/ArtifactsView';
import RequirementsView from './components/RequirementsView';
import RequirementDetail from './components/RequirementDetail';
import FeatureMapView from './components/FeatureMapView';
import SearchView from './components/SearchView';

/* ── WebSocket context ── */

const WebSocketContext = createContext(null);

export function useWebSocket() {
  return useContext(WebSocketContext);
}

function WebSocketProvider({ children }) {
  const wsRef = useRef(null);
  const listenersRef = useRef(new Map());

  const subscribe = useCallback((type, callback) => {
    if (!listenersRef.current.has(type)) {
      listenersRef.current.set(type, new Set());
    }
    listenersRef.current.get(type).add(callback);
    return () => {
      const set = listenersRef.current.get(type);
      if (set) set.delete(callback);
    };
  }, []);

  useEffect(() => {
    let reconnectTimer;

    function connect() {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${protocol}//${window.location.host}/ws`);
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          const handlers = listenersRef.current.get(msg.type);
          if (handlers) {
            handlers.forEach((fn) => fn(msg));
          }
        } catch {
          /* ignore non-JSON messages */
        }
      };

      ws.onclose = () => {
        reconnectTimer = setTimeout(connect, 3000);
      };

      ws.onerror = () => {
        ws.close();
      };
    }

    connect();

    return () => {
      clearTimeout(reconnectTimer);
      if (wsRef.current) wsRef.current.close();
    };
  }, []);

  return (
    <WebSocketContext.Provider value={{ subscribe }}>
      {children}
    </WebSocketContext.Provider>
  );
}

/* ── useApi hook ── */

export function useApi(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(() => {
    if (!url) return;
    setLoading(true);
    setError(null);
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [url]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
}

/* ── App ── */

export default function App() {
  return (
    <BrowserRouter>
      <WebSocketProvider>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="ml-60 flex-1 overflow-y-auto min-h-screen">
            <Routes>
              <Route path="/" element={<ArtifactsView />} />
              <Route path="/requirements" element={<RequirementsView />} />
              <Route path="/requirements/:id" element={<RequirementDetail />} />
              <Route path="/feature-map" element={<FeatureMapView />} />
              <Route path="/search" element={<SearchView />} />
            </Routes>
          </main>
        </div>
      </WebSocketProvider>
    </BrowserRouter>
  );
}
