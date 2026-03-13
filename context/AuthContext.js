import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);

  const signup = (username, password) => {
    setUser({ username, password });
  };

  const login = (username, password) => {
    if (user && user.username === username && user.password === password) {
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const addNote = (text) => {
    const newNote = { id: Date.now().toString(), text };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <AuthContext.Provider
      value={{ user, signup, login, logout, notes, addNote, deleteNote }}
    >
      {children}
    </AuthContext.Provider>
  );
};