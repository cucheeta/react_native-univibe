import React, { useState } from 'react';
import { ChevronRight, Code, Folder, FileText, Play, Copy, Check } from 'lucide-react';

export default function ExpoRouterGuide() {
  const [activeTab, setActiveTab] = useState('estructura');
  const [copiedCode, setCopiedCode] = useState(null);

  const copyCode = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const tabs = [
    { id: 'estructura', label: '📁 Estructura', icon: Folder },
    { id: 'basico', label: '🚀 Navegación Básica', icon: Play },
    { id: 'params', label: '🔗 Parámetros', icon: Code },
    { id: 'avanzado', label: '⚡ Avanzado', icon: FileText }
  ];

  const codeExamples = {
    estructura: {
      title: 'Estructura de carpetas',
      description: 'Expo Router usa el sistema de archivos para crear rutas automáticamente',
      structure: `app/
├── _layout.tsx          → Layout raíz
├── index.tsx            → Pantalla de inicio (/)
├── about.tsx            → Ruta /about
├── (tabs)/              → Grupo de rutas (no afecta URL)
│   ├── _layout.tsx      → Layout de tabs
│   ├── home.tsx         → Tab 1
│   └── profile.tsx      → Tab 2
└── users/
    ├── [id].tsx         → Ruta dinámica /users/123
    └── index.tsx        → Lista /users`,
      code: `// Instalación
npx create-expo-app@latest my-app --template tabs

// O agregar a proyecto existente
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar`
    },
    basico: {
      title: 'Navegación entre pantallas',
      examples: [
        {
          name: 'Link Component',
          code: `import { Link } from 'expo-router';

export default function Home() {
  return (
    <View>
      <Link href="/about">
        <Text>Ir a About</Text>
      </Link>
      
      {/* Con estilo */}
      <Link href="/profile" asChild>
        <Pressable style={styles.button}>
          <Text>Mi Perfil</Text>
        </Pressable>
      </Link>
    </View>
  );
}`
        },
        {
          name: 'Hook useRouter',
          code: `import { useRouter } from 'expo-router';

export default function Screen() {
  const router = useRouter();
  
  const handleNavigation = () => {
    // Navegar a una ruta
    router.push('/details');
    
    // Reemplazar ruta actual (no puedes volver)
    router.replace('/login');
    
    // Volver atrás
    router.back();
    
    // Ir a una ruta específica en el stack
    router.navigate('/home');
  };
  
  return (
    <Pressable onPress={handleNavigation}>
      <Text>Navegar</Text>
    </Pressable>
  );
}`
        }
      ]
    },
    params: {
      title: 'Pasar y recibir parámetros',
      examples: [
        {
          name: 'Enviar parámetros',
          code: `import { Link } from 'expo-router';

// Opción 1: Con Link
<Link href="/users/123">Ver Usuario</Link>

// Opción 2: Con objeto
<Link href={{
  pathname: '/users/[id]',
  params: { id: '123', name: 'Juan' }
}}>
  Ver Usuario
</Link>

// Opción 3: Con router
const router = useRouter();
router.push({
  pathname: '/product/[id]',
  params: { id: '456', color: 'blue' }
});`
        },
        {
          name: 'Recibir parámetros',
          code: `// app/users/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function UserDetail() {
  const { id, name } = useLocalSearchParams();
  
  return (
    <View>
      <Text>Usuario ID: {id}</Text>
      <Text>Nombre: {name}</Text>
    </View>
  );
}

// Para parámetros globales (toda la app)
import { useGlobalSearchParams } from 'expo-router';
const params = useGlobalSearchParams();`
        }
      ]
    },
    avanzado: {
      title: 'Características avanzadas',
      examples: [
        {
          name: 'Layout con Tabs',
          code: `// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}`
        },
        {
          name: 'Stack Navigator',
          code: `// app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ title: 'Inicio' }}
      />
      <Stack.Screen 
        name="details" 
        options={{ 
          title: 'Detalles',
          presentation: 'modal' // Modal en iOS
        }}
      />
    </Stack>
  );
}`
        },
        {
          name: 'Rutas protegidas',
          code: `// app/_layout.tsx
import { Redirect, Stack } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export default function RootLayout() {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }
  
  return <Stack />;
}

// O usar Slot para más control
import { Slot } from 'expo-router';

export default function Layout() {
  return <Slot />;
}`
        }
      ]
    }
  };

  const currentContent = codeExamples[activeTab];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🧭 Guía de Expo Router
          </h1>
          <p className="text-gray-600">
            Navegación basada en archivos para React Native
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 bg-white p-2 rounded-lg shadow-md">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {currentContent.title}
          </h2>
          
          {currentContent.description && (
            <p className="text-gray-600 mb-6">{currentContent.description}</p>
          )}

          {/* Structure view */}
          {activeTab === 'estructura' && (
            <>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
                <pre>{currentContent.structure}</pre>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start gap-2 mb-3">
                  <Code className="text-blue-500 mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold text-gray-800">Instalación</h3>
                  </div>
                </div>
                <div className="relative">
                  <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                    {currentContent.code}
                  </pre>
                  <button
                    onClick={() => copyCode(currentContent.code, 'install')}
                    className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors"
                  >
                    {copiedCode === 'install' ? (
                      <Check size={16} className="text-green-400" />
                    ) : (
                      <Copy size={16} className="text-gray-300" />
                    )}
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Examples view */}
          {activeTab !== 'estructura' && currentContent.examples && (
            <div className="space-y-6">
              {currentContent.examples.map((example, idx) => (
                <div key={idx} className="border-l-4 border-blue-500 pl-4">
                  <h3 className="font-semibold text-lg text-gray-800 mb-3">
                    {example.name}
                  </h3>
                  <div className="relative">
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                      {example.code}
                    </pre>
                    <button
                      onClick={() => copyCode(example.code, `code-${idx}`)}
                      className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors"
                    >
                      {copiedCode === `code-${idx}` ? (
                        <Check size={16} className="text-green-400" />
                      ) : (
                        <Copy size={16} className="text-gray-300" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tips */}
          <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <h3 className="font-semibold text-blue-900 mb-2">💡 Tips importantes</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              {activeTab === 'estructura' && (
                <>
                  <li>• Los archivos en <code className="bg-blue-100 px-1 rounded">app/</code> se convierten automáticamente en rutas</li>
                  <li>• Usa <code className="bg-blue-100 px-1 rounded">_layout.tsx</code> para layouts compartidos</li>
                  <li>• Los paréntesis <code className="bg-blue-100 px-1 rounded">(tabs)</code> agrupan rutas sin afectar la URL</li>
                </>
              )}
              {activeTab === 'basico' && (
                <>
                  <li>• <code className="bg-blue-100 px-1 rounded">router.push()</code> añade a la pila de navegación</li>
                  <li>• <code className="bg-blue-100 px-1 rounded">router.replace()</code> reemplaza la ruta actual</li>
                  <li>• Usa <code className="bg-blue-100 px-1 rounded">asChild</code> en Link para estilizar elementos personalizados</li>
                </>
              )}
              {activeTab === 'params' && (
                <>
                  <li>• Los corchetes <code className="bg-blue-100 px-1 rounded">[id].tsx</code> crean rutas dinámicas</li>
                  <li>• <code className="bg-blue-100 px-1 rounded">useLocalSearchParams()</code> para parámetros de la ruta actual</li>
                  <li>• Los parámetros son siempre strings, convierte cuando sea necesario</li>
                </>
              )}
              {activeTab === 'avanzado' && (
                <>
                  <li>• Usa <code className="bg-blue-100 px-1 rounded">presentation: 'modal'</code> para modales en iOS</li>
                  <li>• <code className="bg-blue-100 px-1 rounded">Redirect</code> es útil para rutas protegidas</li>
                  <li>• Combina Stack, Tabs y Drawer según tus necesidades</li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>
            📚 Documentación oficial:{' '}
            <a 
              href="https://docs.expo.dev/router/introduction/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              docs.expo.dev/router
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
