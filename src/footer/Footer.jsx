import style from './Footer.module.sass';

export function Footer({ activeTasksCount = 0, finishedTasksCount = 0 }) {
  // Получаем текущий год
  const currentYear = new Date().getFullYear();

  return (
    <div className={style.wrapper}>
      <div className={style.tasks_info}>
        <span>Active tasks: {activeTasksCount}</span>
        <span>Finished tasks: {finishedTasksCount}</span>
      </div>

      <div className={style.task_author}>
        Kanban board, {currentYear}
      </div>
    </div>
  );
}