import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import PostForm from '../components/PostForm/PostForm';
import PostList from '../components/PostList/PostList';
import './Main.css';

import { useSWRConfig } from 'swr';

const API_URL = 'https://dev.codeleap.co.uk/careers/';

const Main: React.FC = () => {
    const { username } = useAuth();
    const { mutate } = useSWRConfig();

    const handleCreatePost = async (title: string, content: string) => {
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: username,
                    title,
                    content,
                }),
            });
            if (response.ok) {
                mutate(API_URL);
            }
        } catch (error) {
            console.error('Error creating post:', error);
        }
    };

    return (
        <div className="main-container">
            <header className="main-header">
                <h1>CodeLeap Network</h1>
            </header>
            <main className="main-content">
                <PostForm onSubmit={handleCreatePost} buttonText="Create" />
                <PostList />
            </main>
        </div>
    );
};

export default Main;
