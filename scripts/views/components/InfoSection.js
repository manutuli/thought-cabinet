
window.customElements.define("info-section",
    class extends HTMLElement {
        constructor(){
            super()
            const template = document.getElementById("game-ui-template")
            const templateContent = template.content
            const shadowRoot = this.attachShadow({mode: "open"})
            shadowRoot.appendChild(templateContent.cloneNode(true))
            const {dispatch, subscribe, publish, state} = store()

            /**
             * 
             * @param {Event} e 
             * @returns State Update
             */
            function handleInternalize(e){
                e.preventDefault()
                // const id = e.target.dataset.thoughtId
                const thoughtData = {
                    id : e.target.dataset.thoughtId,
                    name : e.target.dataset.thoughtName,
                    image : e.target.dataset.image,
                    description : e.target.dataset.description,
                    bonus : e.target.dataset.bonus,
                }
                // notify articles section
                publish("fillSlot", dispatch("fillSlot", {...thoughtData}))
            }
            /**
             * 
             * @returns {HTMLElement} Info section
             */
            function createInfoSection(){
                const section = document.createElement("section");
                const image = document.createElement("div")
                const title = document.createElement("h3")
                const text = document.createElement("p")
                const description = document.createElement("div")
                const btn = document.createElement("button")
                section.classList.add("card", "thought-info-section")
                image.classList.add("card-img-top", "thought-color-block")
                title.classList.add("card-title", "thought-title-block")
                text.classList.add("card-text")
                description.classList.add("thought-info-block")
                btn.classList.add("btn", "btn-outline-warning", "thought-info-section")
                /** click from list section
                 * 
                 * @param {Object} thoughtData
                 * @param {number} thoughtData.id 
                 * @param {string} thoughtData.name 
                 * @param {string} thoughtData.image 
                 * @param {string} thoughtData.description 
                 */
                function itemClick({thoughtData}){
                    const {bonus, image, id, description, name} = thoughtData
                    btn.textContent = name
                    btn.dataset.thoughtId = id
                    btn.dataset.thoughtName = name
                    btn.dataset.image = image
                    btn.dataset.description = description
                    btn.dataset.bonus = bonus
                    // if (thoughtData === state.thoughtData) return; 
                    // console.log(thoughtData)
                    // if (thoughtData === state.thoughtData) return; 
                }
                subscribe("itemClick", itemClick)
                btn.addEventListener("click", handleInternalize)
                description.appendChild(text)
                section.appendChild(image)
                section.appendChild(description)
                section.appendChild(title)
                section.appendChild(btn)
                // 
                return section
            }
            shadowRoot.appendChild(createInfoSection())
        }
    }
)