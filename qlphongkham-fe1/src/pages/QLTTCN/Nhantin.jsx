import React, { useEffect, useState, useRef } from 'react';
import { Card, List, Input, Button, Avatar, Row, Col, Empty } from 'antd';
import { SendOutlined, ArrowLeftOutlined, SearchOutlined } from '@ant-design/icons';
import { getAll, apiRequest } from '../../services/api';

import { useNavigate } from "react-router-dom";
const { TextArea } = Input;

export default function ChatPage() {
    const [chatUsers, setChatUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState('');
    const [search, setSearch] = useState('');
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);

    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

    // Scroll xuống cuối
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth'
        });
    }, [messages]);

    // Load danh sách user chat
    const loadChatUsers = async (keyword = '') => {
        try {
            const data = await getAll(`chat/users?keyword=${keyword}`);
            setChatUsers(data);
        } catch (err) {
            console.error(err);
        }
    };

    // Load tin nhắn
    const loadMessages = async (userId) => {
        try {
            const data = await getAll(`chat/${userId}`);
            setMessages(data);
        } catch (err) {
            console.error(err);
        }
    };

    // Realtime
    useEffect(() => {
        if (!currentUser.id || !window.Echo) return;

        const channel = window.Echo.private(`chat.${currentUser.id}`);

        channel
            .subscribed(() => {
                console.log('Subscribed:', currentUser.id);
            })
            .listen('.message.sent', (e) => {
                console.log('Realtime recevied:', e);

                const msg = e.message;

                setMessages(prev => {
                    const exists = prev.some(
                        item => String(item.id) === String(msg.id)
                    );

                    if (exists) return prev;

                    return [...prev, msg];
                });

                loadChatUsers(search);
            });

        return () => {
            channel.stopListening('.message.sent');
            window.Echo.leave(`chat.${currentUser.id}`);
        };
    }, [currentUser.id]);

    // Search user
    useEffect(() => {
        const timer = setTimeout(() => {
            loadChatUsers(search);
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    const handleSelectUser = async (user) => {
        setSelectedUser(user);
        await loadMessages(user.id);
    };

    const handleSend = async () => {
        if (!message.trim() || !selectedUser) return;

        const content = message;

        const tempMsg = {
            id: Date.now(),
            sender_id: currentUser.id,
            receiver_id: selectedUser.id,
            message: content,
            created_at: new Date().toISOString()
        };

        setMessages(prev => [...prev, tempMsg]);

        setMessage('');

        try {
            await apiRequest('/chat/send', 'POST', {
                receiver_id: selectedUser.id,
                message: content
            });

            loadChatUsers(search);
        } catch (err) {
            console.error(err);
        }
    };

    return (
    
    <div
        style={{
            height: '100vh',
            background: '#f0f2f5',
            padding: 20
        }}
    >
        <Row
            gutter={0}
            style={{
                height: '100%',
                borderRadius: 16,
                overflow: 'hidden',
                boxShadow: '0 5px 25px rgba(0,0,0,0.08)',
                background: '#fff'
            }}
        >
            {/* Sidebar */}
            <Col span={7}>
                <div
                    style={{
                        height: '100%',
                        borderRight: '1px solid #eee',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <div
                    style={{
                        padding: 20,
                        borderBottom: '1px solid #eee'
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            marginBottom: 15
                        }}
                    >
                        <Button
                            type="text"
                            shape="circle"
                            icon={<ArrowLeftOutlined />}
                            onClick={() => navigate(-1)}
                        />

                        <h2
                            style={{
                                margin: 0,
                                fontWeight: 700
                            }}
                        >
                            Tin nhắn
                        </h2>
                    </div>

                    <Input
                        placeholder="Tìm kiếm..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            borderRadius: 30
                        }}
                    />
                </div>

                    <div
                        style={{
                            flex: 1,
                            overflowY: 'auto'
                        }}
                    >
                        <List
                            dataSource={chatUsers}
                            renderItem={(item) => (
                                <List.Item
                                    onClick={() =>
                                        handleSelectUser(item)
                                    }
                                    style={{
                                        cursor: 'pointer',
                                        padding: 15,
                                        transition: '0.3s',
                                        background:
                                            selectedUser?.id === item.id
                                                ? '#e6f4ff'
                                                : '#fff'
                                    }}
                                >
                                    <List.Item.Meta
                                        avatar={
                                            <Avatar
                                                size={50}
                                                style={{
                                                    background:
                                                        '#1677ff'
                                                }}
                                            >
                                                {item.username
                                                    ?.charAt(0)
                                                    ?.toUpperCase()}
                                            </Avatar>
                                        }
                                        title={
                                            <b>
                                                {item.username}
                                            </b>
                                        }
                                        description={
                                            item.last_message ||
                                            'Bắt đầu trò chuyện'
                                        }
                                    />
                                </List.Item>
                            )}
                        />
                    </div>
                </div>
            </Col>

            {/* Chat */}
            <Col span={17}>
                {!selectedUser ? (
                    <div
                        style={{
                            height: '100%',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <Empty description="Chọn người để bắt đầu chat" />
                    </div>
                ) : (
                    <div
                        style={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        {/* Header */}
                        <div
                            style={{
                                height: 70,
                                padding: '0 20px',
                                borderBottom:
                                    '1px solid #eee',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                background: '#fff'
                            }}
                        >
                            <Button
                                type="text"
                                icon={<ArrowLeftOutlined />}
                                onClick={() =>
                                    setSelectedUser(null)
                                }
                            />

                            <Avatar
                                size={45}
                                style={{
                                    background: '#1677ff'
                                }}
                            >
                                {selectedUser.username
                                    ?.charAt(0)
                                    ?.toUpperCase()}
                            </Avatar>

                            <div>
                                <div
                                    style={{
                                        fontWeight: 600,
                                        fontSize: 16
                                    }}
                                >
                                    {selectedUser.username}
                                </div>

                                <div
                                    style={{
                                        color: '#52c41a',
                                        fontSize: 12
                                    }}
                                >
                                    Đang hoạt động
                                </div>
                            </div>
                        </div>

                        {/* Messages */}
                        <div
                            style={{
                                flex: 1,
                                overflowY: 'auto',
                                padding: 20,
                                backgroundImage:
                                    "url('https://images.unsplash.com/photo-1518655048521-f130df041f66?w=1200')",
                                backgroundSize: 'cover',
                                backgroundPosition:
                                    'center'
                            }}
                        >
                            {messages.map((msg) => {
                                const isMe =
                                    String(msg.sender_id) ===
                                    String(currentUser.id);

                                return (
                                    <div
                                        key={msg.id}
                                        style={{
                                            display: 'flex',
                                            justifyContent:
                                                isMe
                                                    ? 'flex-end'
                                                    : 'flex-start',
                                            marginBottom: 10
                                        }}
                                    >
                                        <div
                                            style={{
                                                maxWidth: '60%',
                                                padding:
                                                    '10px 15px',
                                                borderRadius:
                                                    isMe
                                                        ? '18px 18px 4px 18px'
                                                        : '18px 18px 18px 4px',
                                                background:
                                                    isMe
                                                        ? '#0084ff'
                                                        : '#fff',
                                                color:
                                                    isMe
                                                        ? '#fff'
                                                        : '#000',
                                                boxShadow:
                                                    '0 2px 8px rgba(0,0,0,0.08)',
                                                wordBreak:
                                                    'break-word'
                                            }}
                                        >
                                            {msg.message}
                                        </div>
                                    </div>
                                );
                            })}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div
                            style={{
                                padding: 15,
                                borderTop:
                                    '1px solid #eee',
                                background: '#fff',
                                display: 'flex',
                                gap: 10
                            }}
                        >
                            <Input
                                size="large"
                                value={message}
                                placeholder="Nhập tin nhắn..."
                                onChange={(e) =>
                                    setMessage(
                                        e.target.value
                                    )
                                }
                                onPressEnter={handleSend}
                                style={{
                                    borderRadius: 30
                                }}
                            />

                            <Button
                                type="primary"
                                shape="circle"
                                size="large"
                                icon={<SendOutlined />}
                                onClick={handleSend}
                            />
                        </div>
                    </div>
                )}
            </Col>
        </Row>
    </div>
);
}