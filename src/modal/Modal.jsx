import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../header/Header';
import { Footer } from '../footer/Footer';
import style from './modal.module.sass';

export function TaskModal() {
  const [task, setTask] = useState(null);
  const [description, setDescription] = useState('');
  const navigate = useNavigate();
  const { taskId } = useParams();

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem('schluesselname'));
    if (savedTasks) {
      for (const column of Object.values(savedTasks)) {
        const foundTask = column.find(t => t.id === taskId);
        if (foundTask) {
          setTask(foundTask);
          setDescription(foundTask.description || foundTask.text || '');
          break;
        }
      }
    }
  }, [taskId]);

  const handleSave = () => {
    const savedTasks = JSON.parse(localStorage.getItem('schluesselname'));

    if (savedTasks && task) {
      const updatedTasks = {};

      for (const [columnKey, tasks] of Object.entries(savedTasks)) {
        updatedTasks[columnKey] = tasks.map(t =>
          t.id === taskId ? { ...t, description } : t
        );
      }

      localStorage.setItem('schluesselname', JSON.stringify(updatedTasks));
      navigate('/');
    }
  };

  const handleClose = () => {
    navigate('/');
  };

  if (!task) {
    return (
      <>
        <Header />
        <div className={style.modalOverlay}>
          <div className={style.modalContainer}>
            <div className={style.modalHeader}>
              <h2>Загрузка...</h2>
              <button className={style.closeButton} onClick={handleClose}>
                ×
              </button>
            </div>
          </div>
        </div>
        <Footer activeTasksCount={0} finishedTasksCount={0} />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className={style.modalOverlay}>
        <div className={style.modalContainer}>
          <div className={style.modalHeader}>
            <h2>Детали задачи</h2>
            <button className={style.closeButton} onClick={handleClose}>
              ×
            </button>
          </div>

          <div className={style.modalContent}>
            <div className={style.taskTitle}>
              <h3>{task.text}</h3>
            </div>

            <div className={style.descriptionSection}>
              <label htmlFor='description' className={style.label}>
                Описание:
              </label>
              <textarea
                id='description'
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder='Добавьте описание к задаче...'
                className={style.textarea}
              />
            </div>

            <div className={style.modalActions}>
              <button onClick={handleSave} className={style.saveButton}>
                Сохранить изменения
              </button>
              <button onClick={handleClose} className={style.cancelButton}>
                Отмена
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer activeTasksCount={0} finishedTasksCount={0} />
    </>
  );
}