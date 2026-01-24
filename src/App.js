import { useState } from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import { KanbanBoard } from './kanbanBoard/KanbanBoard';
import { TaskModal } from './modal/Modal';


function App() { // входная точка
	return(
		<Routes> 			
			<Route path='/' element = {
				<KanbanBoard/>
			}/>

			<Route path='/task/:taskId' element = {
				<TaskModal/>
			}/>
		</Routes>
	)
}

export default App;
