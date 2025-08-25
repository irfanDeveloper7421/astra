import './style.css'
import { setupCounter } from './counter.ts'
import 'bootstrap/dist/css/bootstrap.min.css';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<h2 class="text-primary">Hello</h2>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
