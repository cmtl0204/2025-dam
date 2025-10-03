// src/app/todos.component.ts
import { Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Filtro = 'all' | 'pending' | 'done';

interface Todo {
  id: string;
  title: string;
  done: boolean;
}

@Component({
  standalone: true,
  selector: 'app-todos',
  imports: [CommonModule, FormsModule],
  template: `
    <section class="p-4 max-w-xl mx-auto space-y-4">
      <h1 class="text-2xl font-semibold">Todos (Signals)</h1>

      <!-- Añadir tarea -->
      <form (ngSubmit)="addTodo()" class="flex gap-2">
        <input
          class="flex-1 border rounded px-3 py-2"
          placeholder="Nueva tarea..."
          [ngModel]="newTitle()"
          (ngModelChange)="newTitle.set($event)"
          name="title"
          required
        />
        <button class="border rounded px-4 py-2" type="submit">Agregar</button>
      </form>

      <!-- Filtros -->
      <div class="flex gap-2 items-center">
        <span class="text-sm opacity-70">Filtro:</span>
        <button class="border rounded px-3 py-1" [class.font-bold]="filtro() === 'all'" (click)="setFiltro('all')">Todos</button>
        <button class="border rounded px-3 py-1" [class.font-bold]="filtro() === 'pending'" (click)="setFiltro('pending')">Pendientes</button>
        <button class="border rounded px-3 py-1" [class.font-bold]="filtro() === 'done'" (click)="setFiltro('done')">Hechos</button>
        <span class="ml-auto text-sm">Pendientes: <strong>{{ pendientes() }}</strong></span>
      </div>

      <!-- Lista -->
      <ul class="divide-y border rounded">
        <li *ngFor="let t of todosFiltrados(); trackBy: trackById" class="flex items-center gap-3 p-3">
          <input type="checkbox" [checked]="t.done" (change)="toggle(t.id)" />
          <span [class.line-through]="t.done">{{ t.title }}</span>
          <button class="ml-auto text-red-600" (click)="remove(t.id)">Eliminar</button>
        </li>
        <li *ngIf="todosFiltrados().length === 0" class="p-3 text-sm opacity-70">No hay tareas.</li>
      </ul>

      <!-- Acciones -->
      <div class="flex justify-between">
        <button class="text-sm" (click)="clearDone()">Eliminar completadas</button>
        <button class="text-sm" (click)="reset()">Reset</button>
      </div>
    </section>
  `,
  styles: [`.line-through { text-decoration: line-through; }`]
})
export class TodosComponent {
  // Estado base con signals
  todos = signal<Todo[]>(this.load());
  newTitle = signal('');
  filtro = signal<Filtro>('all');

  // Derivados con computed
  todosFiltrados = computed(() => {
    const f = this.filtro();
    const list = this.todos();
    if (f === 'pending') return list.filter(t => !t.done);
    if (f === 'done') return list.filter(t => t.done);
    return list;
  });

  pendientes = computed(() => this.todos().filter(t => !t.done).length);

  // Efecto: persiste en localStorage cuando cambian los todos
  persistEffect = effect(() => {
    localStorage.setItem('todos.signals.demo', JSON.stringify(this.todos()));
  });

  addTodo() {
    const title = this.newTitle().trim();
    if (!title) return;
    this.todos.update(list => [
      ...list,
      { id: crypto.randomUUID(), title, done: false }
    ]);
    this.newTitle.set('');
  }

  toggle(id: string) {
    this.todos.update(list =>
      list.map(t => t.id === id ? { ...t, done: !t.done } : t)
    );
  }

  remove(id: string) {
    this.todos.update(list => list.filter(t => t.id !== id));
  }

  clearDone() {
    this.todos.update(list => list.filter(t => !t.done));
  }

  setFiltro(f: Filtro) {
    this.filtro.set(f);
  }

  reset() {
    this.todos.set([]);
    this.newTitle.set('');
    this.filtro.set('all');
  }

  trackById = (_: number, t: Todo) => t.id;

  private load(): Todo[] {
    try {
      const raw = localStorage.getItem('todos.signals.demo');
      return raw ? JSON.parse(raw) as Todo[] : [];
    } catch {
      return [];
    }
  }
}
