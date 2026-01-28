import Header from './components/common/Header';
import useAppStore from './store/useAppStore';
import BackgroundSelector from './components/BackgroundSelector';
import CropEditor from './components/editor/CropEditor';
import CanvasEditor from './components/editor/CanvasEditor';

function App() {
  const step = useAppStore((state) => state.step);

  return (
    <div className="app-container">
      <Header />
      <main className="app-content">
        {step === 1 && <BackgroundSelector />}
        {step === 2 && <CropEditor />}
        {step === 3 && <CanvasEditor />}
      </main>

      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          height: 100vh;
        }
        .app-content {
          flex: 1;
          overflow: ${step === 3 ? 'hidden' : 'auto'};
          position: relative;
          display: flex; 
          flex-direction: column;
        }
      `}</style>
    </div>
  );
}

export default App;
