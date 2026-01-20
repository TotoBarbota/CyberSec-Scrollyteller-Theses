import { Layout } from './components/layout/Layout';
import { BootSequence } from './modules/BootSequence';
import { Infrastructure } from './modules/Infrastructure';
import { Vectors } from './modules/Vectors';
import { Exploit } from './modules/Exploit';

function App() {
    return (
        <Layout>
            <BootSequence />
            <Infrastructure />
            <Vectors />
            <Exploit />
            {/* Future modules will be added here */}
        </Layout>
    );
}

export default App;
