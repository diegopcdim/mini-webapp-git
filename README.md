# Reporte de Proyecto: Mini Web App Multi-página
[cite_start]Este proyecto documenta el desarrollo de una aplicación web profesional aplicando flujos de trabajo avanzados en Git, incluyendo gestión de ramas, resolución de conflictos y versionado[cite: 1, 2, 3].

---

## 🛠️ Guía de Ejecución: Fases 1 a 8

### Fase 1: Entorno y Primer Snapshot
* [cite_start]**Configuración de identidad:** Se establecieron las credenciales globales `user.name` y `user.email`[cite: 31].
* [cite_start]**Alias de visualización:** Se creó el alias `1g` para logs gráficos: `git config --global alias.1g "log --graph --oneline --decorate --all"`[cite: 32].
* [cite_start]**Archivo de ignorados:** Se configuró `.gitignore` para omitir archivos `.log` y la carpeta `dist/`[cite: 33].
* **Commit Inicial:** ```bash
  git init
  git add .
  git commit -m "Initial commit: Estructura base de la Web App"
  [cite_start]``` [cite: 34]
* [cite_start]**Conexión Remota:** Se vinculó el repositorio a GitHub y se subió la rama `master`: `git remote add origin [URL]` y `git push -u origin master`[cite: 35].

---

### Fase 2: Funcionalidad de Datos
* [cite_start]**Creación de rama:** `git checkout -b feature/data-loading`[cite: 37].
* **Commits Atómicos:**
  - [cite_start]**Datos JSON:** `git add data.json` y `git commit -m "feat: añadido archivo data.json"`[cite: 38, 40].
  - [cite_start]**Lógica JS:** `git add app.js` y `git commit -m "feat: implementada carga de datos en app.js"`[cite: 39, 40].
* [cite_start]**Verificación:** Se usó `git show [hash]` para auditar los cambios en el código[cite: 41].

---

### Fase 3: Hotfix de Urgencia
* [cite_start]**Contexto de emergencia:** Regreso a la rama estable: `git checkout master`[cite: 44].
* [cite_start]**Rama de corrección:** `git checkout -b hotfix/about-styles`[cite: 44].
* [cite_start]**Snapshot de arreglo:** `git add about.html` y `git commit -m "fix: vinculada hoja de estilos en about.html"`[cite: 45].
* [cite_start]**Fusión Fast-forward:** `git checkout master` y `git merge hotfix/about-styles`[cite: 46].
* [cite_start]**Sincronización:** `git checkout feature/data-loading` y `git merge master`[cite: 47].

---

### Fase 4: Conflictos en la Navegación
* [cite_start]**Rama UI:** `git checkout master` y `git checkout -b feature/ui-update`[cite: 50].
* [cite_start]**Generación de conflicto:** Al intentar fusionar `feature/data-loading` en `master` tras modificar el mismo archivo `index.html`[cite: 52].
* [cite_start]**Resolución:** Edición manual para integrar la estructura `<ul>` con el nuevo enlace de "Proyectos"[cite: 53, 54].
* [cite_start]**Cierre:** `git add index.html` y `git commit -m "merge: resolución de conflicto en navegación"`[cite: 55].

---

### Fase 5: Organización y Refactorización
* **Uso de git mv:** Se movieron los archivos a la carpeta `assets/` manteniendo el historial:
  ```bash
  mkdir assets
  git mv style.css assets/
  git mv app.js assets/
  [cite_start]``` [cite: 57, 58]
* [cite_start]**Commit de refactor:** `git commit -m "refactor: carpetas de assets organizadas"`[cite: 62].

---

### Fase 6: Gestión de Estados Temporales (Stash)
* [cite_start]**Uso de Stash:** Se guardó el trabajo incompleto de traducción: `git stash save "traduccion incompleta"`[cite: 66].
* [cite_start]**Arreglo urgente:** Cambio de color en CSS y commit inmediato[cite: 67].
* [cite_start]**Recuperación:** `git stash pop` para restaurar la traducción y finalizarla[cite: 68, 69].

---

### Fase 7: Etiquetado y Auditoría
* [cite_start]**Hito v1.0:** `git tag -a v1.0-gold -m "Primera entrega de la Web App"`[cite: 71].
* [cite_start]**Búsqueda por contenido:** `git log -S "data.json"`[cite: 73].
* [cite_start]**Versión final:** `git tag v1.0-final` y subida total: `git push origin --tags`[cite: 75].

---

### Fase 8: Migración y Entrega Final
* [cite_start]**Renombrado de rama:** `git branch -m master main`[cite: 77].
* [cite_start]**Sincronización GitHub:** `git push -u origin main` y `git push origin --delete master`[cite: 78, 79].
* [cite_start]**Alias de reporte:** Se creó `git historial` para visualizar el flujo completo[cite: 80, 81].

---

## 📸 Evidencia Visual
![alt text](img/Ej3_3_5.png)
![alt text](img/Ej3_5_4.png) 
![alt text](img/Ej3_6_1.png) 
![alt text](img/Ej3_6_5.png) 
![alt text](img/Ej3_7_3.png) 
![alt text](img/Ej3_7_4.png)