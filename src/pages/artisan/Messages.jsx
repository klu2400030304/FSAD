import { useState } from 'react';
import Button from '../../components/common/Button';

export default function Messages() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'Cultural Consultant',
      subject: 'Product Approval Update',
      message: 'Your handwoven basket has been approved for sale on our platform.',
      date: '2024-02-20',
      read: false
    },
    {
      id: 2,
      from: 'Customer Support',
      subject: 'Order Inquiry',
      message: 'A customer has inquired about the availability of your ceramic pots.',
      date: '2024-02-19',
      read: true
    }
  ]);

  const [selectedMessage, setSelectedMessage] = useState(null);

  const markAsRead = (messageId) => {
    setMessages(messages.map(msg =>
      msg.id === messageId ? { ...msg, read: true } : msg
    ));
  };

  return (
    <div className="messages">
      <h1>Messages</h1>

      <div className="messages-container">
        <div className="messages-list">
          {messages.map(message => (
            <div
              key={message.id}
              className={`message-item ${!message.read ? 'unread' : ''} ${selectedMessage?.id === message.id ? 'selected' : ''}`}
              onClick={() => {
                setSelectedMessage(message);
                markAsRead(message.id);
              }}
            >
              <div className="message-header">
                <strong>{message.from}</strong>
                <span className="message-date">{message.date}</span>
              </div>
              <div className="message-subject">{message.subject}</div>
              <div className="message-preview">
                {message.message.substring(0, 50)}...
              </div>
            </div>
          ))}
        </div>

        <div className="message-content">
          {selectedMessage ? (
            <div className="message-detail">
              <h3>{selectedMessage.subject}</h3>
              <p className="message-meta">
                From: {selectedMessage.from} | Date: {selectedMessage.date}
              </p>
              <div className="message-body">
                {selectedMessage.message}
              </div>
            </div>
          ) : (
            <div className="no-message">
              <p>Select a message to view its content</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}