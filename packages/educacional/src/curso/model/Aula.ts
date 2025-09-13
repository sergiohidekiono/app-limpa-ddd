import { Entidade, EntidadeProps } from "shared";

export interface AulaProps extends EntidadeProps {
    nome: string;
    duracao: number;
    videoURL: string;
    visivel: boolean;
    ordem: number;
}

export default class Aula extends Entidade<Aula, AulaProps> {
    constructor(readonly props: AulaProps) {
        super(props);
    }

    static novo(props: Partial<AulaProps>): Aula {
        return new Aula({
            ...props,
            visivel: props.visivel ?? true,
            duracao: props.duracao ?? 0,
            ordem: props.ordem ?? 1,
        } as AulaProps);
    }

    get nome() {
        return this.props.nome;
    }

    get duracao() {
        return this.props.duracao;
    }

    get videoURL() {
        return this.props.videoURL;
    }

    get visivel() {
        return this.props.visivel;
    }

    get ordem() {
        return this.props.ordem;
    }
}

const c1 = Aula.novo({
    nome: "Aula 1",
    duracao: 60,
    videoURL: "https://www.youtube.com/watch?v=1",
    visivel: true,
    ordem: 1,
});

console.log(c1.nome);
console.log(c1.duracao);
console.log(c1.videoURL);

const c1Alterada = c1.clone({ nome: "Boas Vindas" });
console.log("Objeto alterado: ", c1Alterada);
