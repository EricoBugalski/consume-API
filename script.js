const pageInput = document.getElementById("pageInput")
const searchBtn = document.getElementById("searchBtn")
const resultsDiv = document.getElementById("results")

async function fetchCharacters(page){
    resultsDiv.innerHTML = "<p>Carregando...</p>"

    try {
        const response = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
        const data = await response.json()
        //console.log(data)

        if(data.error){
        resultsDiv.innerHTML = "<p>Página inválida! Tente outra. (1/42)</p>"
    return
        }

        resultsDiv.innerHTML = "<p>Página inválida! Tente outra. (1/42)</p>"
        data.results.forEach(character => {
            const card = document.createElement("div")
            card.className = "card"
            card.innerHTML = `
            <img src= "${character.image}" alt="${character.nome}">
            <h3>${character.name}</h3>
            <p><strong>Status:</strong>${character.status}</p>
            <p><strong>Espécie:</strong>${character.species}</p>
            `
resultsDiv.appendChild(card)
            
        })

    } catch (error) {
        //console.log("deu ruim")
        resultsDiv.innerHTML = "<p>Erro ao buscar personahgens!</p>"
    }
}

searchBtn.addEventListener("click", () => {
    const page = pageInput.value.trim()
    if(page){
        fetchCharacters(page)
    }
})

fetchCharacters(1)