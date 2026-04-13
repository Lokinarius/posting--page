/* SELETORES */
const form                 = document.getElementById('form-review');
const tituloInput          = document.getElementById('titulo-input');
const conteudoInput        = document.getElementById('conteudo-input');
const renderizadorTitulo   = document.getElementById('renderizador-titulo');
const renderizadorConteudo = document.getElementById('renderizador-conteudo');
const postRenderizado      = document.getElementById('post-renderizado');
const postId               = document.getElementById('post-id');
const placeholder          = document.getElementById('placeholder');
const formStatus           = document.getElementById('form-status');
const btnEnviar            = document.querySelector('.btn-enviar');

/* MENU MOBILE */
const navButton = document.getElementById('navButton');
const navLinks  = document.getElementById('navLinks');

navButton.addEventListener('click', () => {
    const aberto = navLinks.classList.toggle('aberto');
    navButton.textContent = aberto ? 'FECHAR' : 'MENU';
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('aberto');
        navButton.textContent = 'MENU';
    });
});

/* LINK ATIVO */
const secoes = document.querySelectorAll('#reviews, #postar');
const links  = document.querySelectorAll('#navLinks a');

const secaoObserver = new IntersectionObserver(
    (entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                const id = entrada.target.getAttribute('id');
                links.forEach(link => {
                    link.classList.remove('ativo');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('ativo');
                    }
                });
            }
        });
    },
    { threshold: 0.4 }
);

secoes.forEach(s => secaoObserver.observe(s));

/* SUBMIT */
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        title:  tituloInput.value,
        body:   conteudoInput.value,
        userId: 1
    };

    btnEnviar.disabled    = true;
    btnEnviar.textContent = '> TRANSMITINDO...';
    formStatus.textContent = '';
    formStatus.className   = 'form-status';

    try {
        const resposta = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method:  'POST',
            body:    JSON.stringify(data),
            headers: { 'Content-type': 'application/json; charset=UTF-8' }
        });

        if (!resposta.ok) throw new Error('Falha na transmissão');

        const retorno = await resposta.json();

        renderizadorTitulo.innerHTML   = data.title;
        renderizadorConteudo.innerHTML = data.body;
        postId.textContent             = retorno.id;

        postRenderizado.classList.remove('oculto');
        placeholder.style.display = 'none';

        formStatus.textContent = '> TRANSMISSÃO CONCLUÍDA COM SUCESSO';
        formStatus.className   = 'form-status ok';

        postRenderizado.scrollIntoView({ behavior: 'smooth', block: 'center' });

        form.reset();

    } catch (erro) {
        formStatus.textContent = '> ERRO AO ENVIAR O POST';
        formStatus.className   = 'form-status err';
        console.error(erro);

    } finally {
        btnEnviar.disabled    = false;
        btnEnviar.textContent = '> TRANSMITIR';
    }
});