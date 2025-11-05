import { Component } from '@angular/core';

import { Aluno } from './aluno';
import { AlunoService } from './aluno.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
   constructor(private alunoService: AlunoService) {}

   aluno: Aluno = new Aluno();
   alunos: Aluno[] = [];
   cpfduplicado: boolean = false;

   async criarAluno(a: Aluno): Promise<void> { 
     try {
       const alunoSalvo = await this.alunoService.criar(a);

       if (alunoSalvo) { 
         this.alunos.push(a);
         this.aluno = new Aluno();
       } else {
         this.cpfduplicado = true;
       }
     } catch (erro) {
       console.error("Falha ao salvar aluno:", erro);
       this.cpfduplicado = true; 
     }
   }

   onMove(): void {
      this.cpfduplicado = false;
   }
}