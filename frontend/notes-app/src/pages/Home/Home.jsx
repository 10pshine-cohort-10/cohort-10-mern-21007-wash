import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import { MdAdd } from "react-icons/md";
import NavBar from "../../components/NavBar";
import NoteCard from "../../components/cards/NoteCard";
import AddEditNotes from "./AddEditNotes";
import axiosInstance from "../../utils/axiosInstance";
import { stripHtml } from "../../utils/helper";

Modal.setAppElement("#root");

const Home = () => {
  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null,
  });

  const [userInfo, setUserInfo] = useState(null);
  const [allNotes, setAllNotes] = useState([]);
  const [isSearch, setIsSearch] = useState(false);
  const navigate = useNavigate();

  const getUserInfo = async () => {
    try {
      const response = await axiosInstance.get("/get-user");
      if (response.data && response.data.user) {
        setUserInfo(response.data.user);
      }
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.clear();
        navigate("/login");
      }
    }
  };

  const getAllNotes = async () => {
    try {
      const response = await axiosInstance.get("/get-all-notes");
      if (response.data && response.data.notes) {
        setAllNotes(response.data.notes);
      }
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  const onSearchNote = async (query) => {
    if (!query) {
      setIsSearch(false);
      getAllNotes();
      return;
    }
    try {
      const response = await axiosInstance.get("/search-notes", {
        params: { query },
      });
      if (response.data && response.data.notes) {
        setIsSearch(true);
        setAllNotes(response.data.notes);
      }
    } catch (error) {
      console.error("Error searching notes:", error);
    }
  };

  const handleClearSearch = () => {
    setIsSearch(false);
    getAllNotes();
  };

  const handleEdit = (noteDetails) => {
    setOpenAddEditModal({ isShown: true, type: "edit", data: noteDetails });
  };

  const handleDelete = async (note) => {
    try {
      await axiosInstance.delete(`/delete-note/${note._id}`);
      getAllNotes();
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const handlePinNote = async (note) => {
    try {
      await axiosInstance.put(`/update-note-isPinned/${note._id}`, {
        noteId: note._id,
        isPinned: !note.isPinned,
      });
      getAllNotes();
    } catch (error) {
      console.error("Error pinning note:", error);
    }
  };

  useEffect(() => {
    getUserInfo();
    getAllNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <NavBar
        userInfo={userInfo}
        onSearchNote={onSearchNote}
        onClearSearch={handleClearSearch}
      />
      <div className="container mx-auto">
        {allNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 px-4">
            {allNotes.map((item) => (
              <NoteCard
                key={item._id}
                title={item.title}
                date={new Date(item.createdOn).toLocaleDateString()}
                content={stripHtml(item.content)}
                tags={
                  Array.isArray(item.tags) && item.tags.length
                    ? item.tags.map((t) => `#${t}`).join(" ")
                    : ""
                }
                isPinned={item.isPinned}
                onEdit={() => handleEdit(item)}
                onDelete={() => handleDelete(item)}
                onPinNote={() => handlePinNote(item)}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-400 mt-20">
            {isSearch
              ? "No notes match your search"
              : "No notes yet. Create one!"}
          </p>
        )}
      </div>

      <button
        className="w-16 h-16 flex items-center justify-center rounded-2xl bg-primary hover:bg-blue-600 fixed right-10 bottom-10"
        onClick={() =>
          setOpenAddEditModal({ isShown: true, type: "add", data: null })
        }
      >
        <MdAdd className="text-[32px] text-white" />
      </button>

      <Modal
        isOpen={openAddEditModal.isShown}
        onRequestClose={() =>
          setOpenAddEditModal({ isShown: false, type: "add", data: null })
        }
        style={{
          overlay: { backgroundColor: "rgba(0,0,0, 0.2)", zIndex: 1000 },
        }}
        contentLabel="Add or Edit Note"
        className="w-[90%] md:w-[60%] max-h-[80vh] bg-white rounded-md mx-auto mt-14 p-5 overflow-auto"
      >
        <AddEditNotes
          type={openAddEditModal.type}
          noteData={openAddEditModal.data}
          getAllNotes={getAllNotes}
          onClose={() =>
            setOpenAddEditModal({ isShown: false, type: "add", data: null })
          }
        />
      </Modal>
    </>
  );
};

export default Home;
