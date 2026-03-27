import { useState, useEffect } from 'react';
import useAppStore from './store/useAppStore';
import { api } from './api';
import Header from './components/layout/Header';
import InboxPanel from './components/inbox/InboxPanel';
import WorkspacePage from './pages/WorkspacePage';

export default function App() {
  const {
    conversations, conversationsLoading,
    setConversations, setConversationsLoading,
  } = useAppStore();

  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    setConversationsLoading(true);
    api.getConversations()
      .then(data => setConversations(data))
      .catch(console.error)
      .finally(() => setConversationsLoading(false));
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-page">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <InboxPanel
          conversations={conversations}
          activeId={activeId}
          onSelect={setActiveId}
          loading={conversationsLoading}
        />
        <WorkspacePage conversationId={activeId} />
      </div>
    </div>
  );
}
