import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../components/AppLayout/AppLayout";
import { ProtectedRoute, PublicOnlyRoute } from "../components/RouteGuards/RouteGuards";
import LandingPage from "../pages/LandingPage/LandingPage";
import TopicPage from "../pages/TopicPage/TopicPage";
import LessonPage from "../pages/LessonPage/LessonPage";
import ExercisePage from "../pages/ExercisePage/ExercisePage";
import PlacementTestPage from "../pages/PlacementTestPage/PlacementTestPage";
import AccountPage from "../pages/AccountPage/AccountPage";
import ReferencePage from "../pages/ReferencePage/ReferencePage";
import PlaceholderPage from "../pages/PlaceholderPage/PlaceholderPage";
import LoginPage from "../pages/LoginPage/LoginPage";
import RegisterPage from "../pages/RegisterPage/RegisterPage";
import TopicAssessmentPage from "../pages/TopicAssessmentPage/TopicAssessmentPage";

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [{
      element: <AppLayout />,
      children: [
        { path: "/", element: <LandingPage /> },
        { path: "/reference", element: <ReferencePage /> },
        { path: "/ai", element: <PlaceholderPage title="AI-репетитор" description="Персональный AI-помощник для практики английского, объяснения ошибок и диалогов. Сейчас мы проектируем безопасную интеграцию и готовим этот раздел к запуску." /> },
        { path: "/placement-test", element: <PlacementTestPage /> },
        { path: "/topic/:topicId", element: <TopicPage /> },
        { path: "/topic/:topicId/assessment", element: <TopicAssessmentPage /> },
        { path: "/lesson/:lessonId", element: <LessonPage /> },
        { path: "/exercise/:lessonId", element: <ExercisePage /> },
        { path: "/account", element: <AccountPage /> },
      ],
    }],
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
    ],
  },
]);
