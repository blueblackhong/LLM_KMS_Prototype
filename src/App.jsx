import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DocumentProvider } from "./context/DocumentContext";
import LibraryPage from "./pages/LibraryPage";
import UploadPage from "./pages/UploadPage";
import DetailPage from "./pages/DetailPage";

function App() {
  return (
    <DocumentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LibraryPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/documents/:id" element={<DetailPage />} />
        </Routes>
      </BrowserRouter>
    </DocumentProvider>
  );
}

export default App;
