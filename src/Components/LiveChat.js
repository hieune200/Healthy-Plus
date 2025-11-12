import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../Styles/LiveChat.css";
import { useTranslation } from 'react-i18next';

function LiveChat({ show, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const bottomRef = useRef(null);
  const { t } = useTranslation();

  useEffect(() => {
    const loadHistory = async () => {
      if (!show) return;
      try {
        const res = await fetch("/api/chat/history");
        if (res.ok) {
          const ct = res.headers.get('content-type') || '';
          if (ct.includes('application/json')) {
            const data = await res.json();
            const hist = data?.history || [];
            if (hist.length > 0) {
              setMessages(hist);
              return;
            }
          } else {
            // server returned HTML (likely index.html) — likely server not running or proxy missing
            console.warn('Unexpected non-JSON response from /api/chat/history');
            toast.error(t('chat_server_html_error'));
          }
        }
      } catch (err) {
        // ignore
      }

      // fallback welcome if no history
      setMessages((m) => [
        ...m,
        { sender: "bot", text: t('chat_welcome'), ts: Date.now() },
      ]);
    };

    loadHistory();
  }, [show, t]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { sender: "user", text: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!res.ok) {
        // try to read response as text for more info
        const text = await res.text();
        throw new Error(text || "Server error");
      }

      const ct = res.headers.get('content-type') || '';
      let data = null;
      if (ct.includes('application/json')) {
        data = await res.json();
      } else {
        // non-JSON response (likely HTML) — provide a helpful error message
        throw new Error('Unexpected response from server. Ensure the chat server is running and proxy is configured.');
      }

  const reply = data?.reply || t('chat_unavailable');
      // server already saved history; just append to UI from response
      setMessages((m) => [...m, { sender: "bot", text: reply, ts: Date.now() }]);
    } catch (err) {
      // Show friendly error to user
      const message = err?.message?.includes('<!DOCTYPE')
        ? t('chat_server_html_error')
        : `${t('chat_error')}: ${err.message}`;
      setMessages((m) => [...m, { sender: "bot", text: message }]);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!show) return null;

  return (
    <div className="livechat-overlay" onClick={onClose}>
      <div className="livechat-container" onClick={(e) => e.stopPropagation()}>
        <div className="livechat-header">
          <h3>Trò chuyện</h3>
          <div style={{display: 'flex', gap:8, alignItems:'center'}}>
            <button
              className="livechat-clear"
              onClick={async () => {
                const ok = window.confirm(t('chat_clear_confirm'));
                if (!ok) return;
                try {
                  const r = await fetch('/api/chat/history', { method: 'DELETE' });
                  if (r.ok) {
                    setMessages([{ sender: 'bot', text: t('chat_history_deleted'), ts: Date.now() }]);
                    toast.success(t('chat_delete_success'));
                  } else {
                    toast.error(t('chat_delete_fail'));
                  }
                } catch (err) {
                  toast.error(t('chat_delete_error'));
                }
              }}
              title={t('chat_clear')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{marginRight: '4px'}}>
                <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" stroke="currentColor" strokeWidth="2"/>
                <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              {t('chat_clear')}
            </button>

            <button className="livechat-close" onClick={onClose} aria-label={t('close')}>
              ×
            </button>
          </div>
        </div>

        <div className="livechat-messages">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`livechat-message ${m.sender === "bot" ? "bot" : "user"}`}
            >
              <div className="livechat-message-text">{m.text}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="livechat-input-area">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('chat_placeholder')}
            rows={2}
          />
          <button
            className="livechat-send"
            onClick={sendMessage}
            disabled={isSending}
          >
            {isSending ? t('chat_sending') : t('chat_send')}
          </button>
        </div>
        <ToastContainer position="top-center" autoClose={4000} />
      </div>
    </div>
  );
}

export default LiveChat;
