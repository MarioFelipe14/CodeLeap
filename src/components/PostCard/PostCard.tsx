import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import deleteIcon from '../../img/Vector (1).png';
import editIcon from '../../img/Vector.png';
import { useAuth } from '../../contexts/AuthContext';
import Modal from '../Modal/Modal';
import PostForm from '../PostForm/PostForm';
import './PostCard.css';

interface PostCardProps {
    post: {
        id: number;
        username: string;
        created_datetime: string;
        title: string;
        content: string;
    };
    onUpdate: () => void;
}

const API_URL = 'https://dev.codeleap.co.uk/careers/';

const PostCard: React.FC<PostCardProps> = ({ post, onUpdate }) => {
    const { username: currentUsername } = useAuth();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const isOwner = post.username === currentUsername;

    const handleDelete = async () => {
        try {
            const response = await fetch(`${API_URL}${post.id}/`, {
                method: 'DELETE',
            });
            if (response.ok) {
                onUpdate();
                setIsDeleteModalOpen(false);
            }
        } catch (error) {
            console.error('Error deleting post:', error);
        }
    };

    const handleEdit = async (title: string, content: string) => {
        try {
            const response = await fetch(`${API_URL}${post.id}/`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title, content }),
            });
            if (response.ok) {
                onUpdate();
                setIsEditModalOpen(false);
            }
        } catch (error) {
            console.error('Error editing post:', error);
        }
    };

    return (
        <div className="card post-card">
            <header className="post-header">
                <h3 className="post-title">{post.title}</h3>
                {isOwner && (
                    <div className="post-actions">
                        <button className="icon-button" onClick={() => setIsDeleteModalOpen(true)}>
                            <img src={deleteIcon} alt="delete" height={22.5} />
                        </button>
                        <button className="icon-button" onClick={() => setIsEditModalOpen(true)}>
                            <img src={editIcon} alt="edit" height={22.5} />
                        </button>
                    </div>
                )}
            </header>
            <div className="post-details">
                <div className="post-meta">
                    <span className="username">@{post.username}</span>
                    <span className="timestamp">
                        {formatDistanceToNow(new Date(post.created_datetime), { addSuffix: true })}
                    </span>
                </div>
                <p className="post-content">{post.content}</p>
            </div>

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && (
                <Modal onClose={() => setIsDeleteModalOpen(false)}>
                    <div className="delete-confirmation">
                        <h2>Are you sure you want to delete this item?</h2>
                        <div className="modal-actions">
                            <button className="cancel-button" onClick={() => setIsDeleteModalOpen(false)}>
                                Cancel
                            </button>
                            <button className="delete-button" onClick={handleDelete}>
                                Delete
                            </button>
                        </div>
                    </div>
                </Modal>
            )}

            {/* Edit Modal */}
            {isEditModalOpen && (
                <Modal onClose={() => setIsEditModalOpen(false)}>
                    <PostForm
                        title="Edit item"
                        initialTitle={post.title}
                        initialContent={post.content}
                        onSubmit={handleEdit}
                        buttonText="Save"
                        onCancel={() => setIsEditModalOpen(false)}
                        isModal={true}
                    />
                </Modal>
            )}
        </div>
    );
};

export default PostCard;
