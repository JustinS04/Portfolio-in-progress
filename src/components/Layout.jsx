import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import DataCanvas from './DataCanvas';

export default function Layout() {
  return (
    <>
      <DataCanvas />
      <Navbar />
      <Outlet />
    </>
  );
}
