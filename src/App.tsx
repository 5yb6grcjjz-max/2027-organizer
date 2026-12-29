
import { useState } from "react";
import {
  LayoutDashboard, CalendarDays, CheckSquare, Target,
  GraduationCap, Wallet, NotebookPen, ChartNoAxesCombined,
  Settings, Plus, Search, Bell, ArrowUpRight, CircleCheck,
  Clock, Sun, ChevronRight
} from "lucide-react";

const sections = [
  { name: "Inicio", icon: LayoutDashboard },
  { name: "Calendario", icon: CalendarDays },
  { name: "Tareas", icon: CheckSquare },
  { name: "Hábitos", icon: CircleCheck },
  { name: "Estudios", icon: GraduationCap },
  { name: "Objetivos", icon: Target },
  { name: "Finanzas", icon: Wallet },
  { name: "Notas", icon: NotebookPen },
  { name: "Estadísticas", icon: ChartNoAxesCombined }
];

export default function App() {
  const [active, setActive] = useState("Inicio");
  const [tasks, setTasks] = useState([
    { name: "Organizar mi semana", done: false },
    { name: "Revisar objetivos", done: false },
    { name: "Estudiar Euskera", done: true }
  ]);
  const [habits, setHabits] = useState([
    { name: "Leer", done: false },
    { name: "Estudiar", done: false },
    { name: "Organizar el día", done: true }
  ]);

  const completed = tasks.filter(t => t.done).length;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">2</div>
          <div><strong>2027</strong><small>PERSONAL OS</small></div>
        </div>
        <span className="nav-label">WORKSPACE</span>
        <nav>
          {sections.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={active === item.name ? "nav-item active" : "nav-item"}
                onClick={() => setActive(item.name)}
              >
                <Icon size={19}/>
                {item.name}
              </button>
            );
          })}
        </nav>
        <button className="nav-item settings" onClick={() => setActive("Ajustes")}>
          <Settings size={19}/> Ajustes
        </button>
        <div className="sidebar-bottom">TU ESPACIO. TU AÑO.</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span className="breadcrumb">2027 / {active}</span>
          <div className="top-actions">
            <button className="icon-button"><Search size={19}/></button>
            <button className="icon-button"><Bell size={19}/></button>
            <div className="avatar">A</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome">
            <div>
              <span className="eyebrow"><Sun size={15}/> TU ESPACIO PERSONAL</span>
              <h1>{active === "Inicio" ? "Un nuevo año." : active}</h1>
              <p>{active === "Inicio" ? "Organiza tus ideas. Construye tu año." : "Todo lo que necesitas, en un solo lugar."}</p>
            </div>
            <span className="year">2027</span>
          </div>

          {active === "Inicio" ? (
            <>
              <div className="stats">
                <div className="stat-card">
                  <span>TAREAS COMPLETADAS</span>
                  <strong>{completed}/{tasks.length}</strong>
                  <small>Progreso de tus tareas</small>
                </div>
                <div className="stat-card">
                  <span>HÁBITOS DE HOY</span>
                  <strong>{habits.filter(h => h.done).length}/{habits.length}</strong>
                  <small>Seguimiento diario</small>
                </div>
                <div className="stat-card">
                  <span>OBJETIVOS</span>
                  <strong>0</strong>
                  <small>Empieza a definir tus metas</small>
                </div>
              </div>

              <div className="dashboard-grid">
                <section className="panel tasks-panel">
                  <div className="panel-heading">
                    <div><span className="eyebrow">PRODUCTIVIDAD</span><h2>Mis tareas</h2></div>
                    <button className="icon-button"><Plus size={19}/></button>
                  </div>
                  {tasks.map((task, i) => (
                    <button className="check-row" key={i}
                      onClick={() => setTasks(old => old.map((t, j) => j === i ? {...t, done: !t.done} : t))}>
                      <span className={task.done ? "check checked" : "check"}>{task.done && "✓"}</span>
                      <span className={task.done ? "task-done" : ""}>{task.name}</span>
                    </button>
                  ))}
                  <button className="text-link" onClick={() => setActive("Tareas")}>Ver todas <ChevronRight size={15}/></button>
                </section>

                <section className="panel habits-panel">
                  <div className="panel-heading">
                    <div><span className="eyebrow">CONSTANCIA</span><h2>Hábitos diarios</h2></div>
                    <CircleCheck size={21}/>
                  </div>
                  {habits.map((habit, i) => (
                    <button className="check-row" key={i}
                      onClick={() => setHabits(old => old.map((h, j) => j === i ? {...h, done: !h.done} : h))}>
                      <span className={habit.done ? "check checked" : "check"}>{habit.done && "✓"}</span>
                      <span>{habit.name}</span>
                    </button>
                  ))}
                  <button className="text-link" onClick={() => setActive("Hábitos")}>Ver hábitos <ChevronRight size={15}/></button>
                </section>

                <section className="panel goal-panel">
                  <span className="eyebrow">VISIÓN ANUAL</span>
                  <h2>Tu año, tus reglas.</h2>
                  <p>Define lo que quieres conseguir en 2027 y convierte tus ideas en acciones.</p>
                  <button className="primary-button" onClick={() => setActive("Objetivos")}>Crear objetivos <ArrowUpRight size={16}/></button>
                </section>

                <section className="panel focus-panel">
                  <span className="eyebrow">ENFOQUE</span>
                  <h2>Tu siguiente paso</h2>
                  <p><Clock size={16}/> Empieza por una tarea importante.</p>
                  <button className="text-link" onClick={() => setActive("Calendario")}>Organizar mi día <ChevronRight size={15}/></button>
                </section>
              </div>
            </>
          ) : (
            <section className="panel section-placeholder">
              <div className="placeholder-icon"><LayoutDashboard size={28}/></div>
              <h2>{active}</h2>
              <p>Este espacio está preparado para construir tu módulo de {active.toLowerCase()}.</p>
              <button className="primary-button" onClick={() => setActive("Inicio")}>Volver al inicio <ArrowUpRight size={16}/></button>
            </section>
          )}
          <footer>2027 PERSONAL OS · HECHO PARA ORGANIZAR TU AÑO</footer>
        </div>
      </main>
    </div>
  );
}
