import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { NewMeal } from './pages/NewMeal';
import { EditMeal } from './pages/EditMeal';
import { MealDetails } from './pages/MealDetails';
import { Metrics } from './pages/Metrics';
import { Register } from './pages/Register';
import { Login } from './pages/Login';
import { Welcome } from './pages/Welcome';

export function Router() {
    return (
        <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/home" element={<Home />} />
            <Route path="/new" element={<NewMeal />} />
            <Route path="/meals/:id" element={<MealDetails />} />
            <Route path="/meals/:id/edit" element={<EditMeal />} />
            <Route path="/metrics" element={<Metrics />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
        </Routes>
    );
}
