import React, { useState, useEffect } from 'react';
import './PostForm.css';

interface PostFormProps {
    title?: string;
    initialTitle?: string;
    initialContent?: string;
    onSubmit: (title: string, content: string) => Promise<void>;
    buttonText: string;
    onCancel?: () => void;
    isModal?: boolean;
}

const PostForm: React.FC<PostFormProps> = ({
    title = "What's on your mind?",
    initialTitle = '',
    initialContent = '',
    onSubmit,
    buttonText,
    onCancel,
    isModal = false
}) => {
    const [postTitle, setPostTitle] = useState(initialTitle);
    const [content, setContent] = useState(initialContent);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (postTitle.trim() && content.trim()) {
            setLoading(true);
            try {
                await onSubmit(postTitle, content);
                if (!isModal) {
                    setPostTitle('');
                    setContent('');
                }
            } catch (error) {
                console.error('Error submitting post:', error);
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className={`post-form-container ${isModal ? 'is-modal' : 'card'}`}>
            <h2 className="form-title">{title}</h2>
            <div className="input-group">
                <label htmlFor="post-title">Title</label>
                <input
                    id="post-title"
                    type="text"
                    placeholder="Hello world"
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                />
            </div>
            <div className="input-group">
                <label htmlFor="post-content">Content</label>
                <textarea
                    id="post-content"
                    placeholder="Content here"
                    rows={5}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
            </div>
            <div className="form-actions">
                {onCancel && (
                    <button className="cancel-button" onClick={onCancel} disabled={loading}>
                        Cancel
                    </button>
                )}
                <button
                    className={`submit-button ${buttonText === 'Create' ? 'create' : 'save'}`}
                    onClick={handleSubmit}
                    disabled={!postTitle.trim() || !content.trim() || loading}
                >
                    {loading ? 'Saving...' : buttonText}
                </button>
            </div>
        </div>
    );
};

export default PostForm;
