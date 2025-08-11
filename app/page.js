'use client';

// Removed Ant Design compatibility patch and CSS import as they were causing a build error.
import { useState } from 'react';
import { Typography, Divider, Button, Space, Input, message } from 'antd';
import React from 'react';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

export default function HomePage() {
  const [profile, setProfile] = useState({
    name: "Input Nama",
    description: "Input Deskripsi",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [editedName, setEditedName] = useState(profile.name);
  const [editedDescription, setEditedDescription] = useState(profile.description);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    setProfile({
      name: editedName,
      description: editedDescription,
    });
    setIsEditing(false);
    message.success('Profil berhasil diperbarui!');
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedName(profile.name);
    setEditedDescription(profile.description);
  };

  const handleDeleteClick = () => {
    setIsConfirmingDelete(true);
  };

  const handleConfirmDelete = () => {
    setProfile({ name: "", description: "Profil telah dihapus." });
    message.success('Profil berhasil dihapus!');
    setIsConfirmingDelete(false);
    setIsEditing(false);
  };

  const handleCancelDelete = () => {
    setIsConfirmingDelete(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4 font-sans">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl">
        <div className="text-center">
          {isEditing ? (
            <>
              <Input
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="mt-1 mb-4"
                placeholder="Nama"
              />
              <TextArea
                rows={4}
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                className="mt-1"
                placeholder="Deskripsi"
              />
            </>
          ) : (
            <>
              <Title level={2}>{profile.name}</Title>
              <Paragraph className="text-gray-600 leading-relaxed">{profile.description}</Paragraph>
            </>
          )}
        </div>

        <Divider />

        <div className="flex justify-center">
          <Space size="large">
            {isConfirmingDelete ? (
              <>
                <Button
                  type="primary"
                  danger
                  size="large"
                  onClick={handleConfirmDelete}
                >
                  Ya, Hapus
                </Button>
                <Button
                  size="large"
                  onClick={handleCancelDelete}
                >
                  Tidak, Kembali
                </Button>
              </>
            ) : isEditing ? (
              <>
                <Button
                  type="primary"
                  size="large"
                  onClick={handleSaveEdit}
                >
                  Simpan
                </Button>
                <Button
                  size="large"
                  onClick={handleCancelEdit}
                >
                  Batal
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="primary"
                  size="large"
                  onClick={handleEditClick}
                >
                  Edit
                </Button>
                <Button
                  type="primary"
                  danger
                  size="large"
                  onClick={handleDeleteClick}
                >
                  Delete
                </Button>
              </>
            )}
          </Space>
        </div>
      </div>
    </div>
  );
}
