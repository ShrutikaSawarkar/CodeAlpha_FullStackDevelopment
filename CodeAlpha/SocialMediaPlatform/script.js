async function addPost() {

    let text =
    document.getElementById('post').value;

    await fetch('/post', {

        method: 'POST',

        headers: {
            'Content-Type':
            'application/json'
        },

        body: JSON.stringify({
            text: text
        })

    });

    loadPosts();
}

async function like(id){

    await fetch('/like/' + id,{

        method:'POST'

    });

    loadPosts();

}

async function loadPosts(){

    const response =
    await fetch('/posts');

    const posts =
    await response.json();

    let html='';

    posts.forEach((p,i)=>{

        html += `
        <div class="card">

        <p>${p.text}</p>

        <button onclick="like(${i})">

        Like (${p.likes})

        </button>

        </div>
        `;

    });

    document.getElementById('feed')
    .innerHTML = html;
}

loadPosts();