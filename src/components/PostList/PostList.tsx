import React from 'react';
import useSWR from 'swr';
import PostCard from '../PostCard/PostCard';
import './PostList.css';

const API_URL = 'https://dev.codeleap.co.uk/careers/';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const PostList: React.FC = () => {
    const { data, error, isLoading, mutate } = useSWR(API_URL, fetcher, {
        refreshInterval: 5000, // Poll every 5 seconds for simulation
    });

    if (error) return <div className="loading-state">Failed to load posts</div>;
    if (isLoading) return <div className="loading-state">Loading feed...</div>;

    const posts = data?.results || [];

    return (
        <div className="post-list">
            {posts.map((post: any) => (
                <PostCard key={post.id} post={post} onUpdate={() => mutate()} />
            ))}
            <div className="pagination-info">
                {data?.next && <button className="load-more" onClick={() => {/* Handle pagination if needed */ }}>Next Page</button>}
            </div>
        </div>
    );
};

export default PostList;
