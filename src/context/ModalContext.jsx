import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  const openAdmission = () => setIsAdmissionOpen(true);
  const closeAdmission = () => setIsAdmissionOpen(false);

  const openDepartment = (dept) => setSelectedDepartment(dept);
  const closeDepartment = () => setSelectedDepartment(null);

  const openLightbox = (imgData) => setSelectedImage(imgData);
  const closeLightbox = () => setSelectedImage(null);

  return (
    <ModalContext.Provider
      value={{
        isSearchOpen,
        openSearch,
        closeSearch,
        isAdmissionOpen,
        openAdmission,
        closeAdmission,
        selectedDepartment,
        openDepartment,
        closeDepartment,
        selectedImage,
        openLightbox,
        closeLightbox
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModals = () => useContext(ModalContext);
