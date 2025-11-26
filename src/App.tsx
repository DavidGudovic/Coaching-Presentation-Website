import {BrowserRouter, Route, Routes} from 'react-router';
import Layout from '@/components/layout/Layout';
import Landing from '@/pages/Landing';
import AboutMe from '@/pages/AboutMe';
import FreeResources from '@/pages/FreeResources';
import Programme from '@/pages/Programme';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout/>}>
                    <Route index element={<Landing/>}/>
                    <Route path="about" element={<AboutMe/>}/>
                    <Route path="resources" element={<FreeResources/>}/>
                    <Route path="programme" element={<Programme/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;