import style from '@/components/dashboard/dashboard.module.css'

export const metadata = { title: 'Dashboard | solveX' }

export default function DashboardLayout({ children }) {
  return (
    <div className={style.shell}>
      {children}
    </div>
  )
}
