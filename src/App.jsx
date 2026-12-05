import Layout from './Layout';
import Portfolio from './pages/Portfolio';
import Projects from './pages/Projects';
import Video from './pages/Video';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Speaking from './pages/Speaking';

// Resolved by Vite at build time — keys are file paths like '/src/content/blog/foo.md'
// Adding a new .md file and rebuilding automatically adds a new prerendered route.
const blogModules = import.meta.glob('/src/content/blog/*.md');

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Portfolio /> },
      { path: 'projects', element: <Projects /> },
      { path: 'video', element: <Video /> },
      { path: 'about', element: <Home /> },
      { path: 'blog', element: <Blog /> },
      {
        path: 'blog/:slug',
        element: <BlogPost />,
        getStaticPaths: () =>
          Object.keys(blogModules).map(
            (p) => `/blog/${p.split('/').pop().replace('.md', '')}`
          ),
      },
      { path: 'speaking', element: <Speaking /> },
    ],
  },
];
