/**
 * @typedef ThoughtsList
 * @type {object} 
 * @property {number} id - thought ID
 * @property {number} bonus - thought image
 * @property {boolean} completed - thought status
 * @property {string} description - thought description
 * @property {string} image - thought image
 * @property {string} name - thought name
 */
/** 
 * @type {ThoughtsList} - list of thoughts
 * 
*/
window.customElements.define("list-section",
    class extends HTMLElement {
        constructor(){
            super()
            const template = document.getElementById("game-ui-template")
            const templateContent = template.content
            const shadowRoot = this.attachShadow({mode: "open"})
            shadowRoot.appendChild(templateContent.cloneNode(true))
            // this.internals_ = this.attachInternals()
            // this.internals_.states.add(`item-${id}`)
            // console.log(this.internals_.states)

            const { getThoughtById, getThoughtsList} = fetchAPI 
            const {dispatch, subscribe, publish, state} = store()

            /**
             * 
             * @param {Event} e 
             * @returns State Update
             */
            function handleItemClick(e){
                e.preventDefault()
                const id = e.target.dataset.thoughtId
                const status = e.target.dataset.status
                // 
                if (status === "disabled") return
                const promise = getThoughtById(id)
                promise.then((info) => {
                    // 
                    if (!info) return
                    //  notify info section
                    publish("itemClick", dispatch("itemClick", {...info}))
                })
            }
            /**
             * 
             * @param {promise} promise
             * @returns {HTMLElement} Section
             */ 
            function createListSection(promise){
                const section = document.createElement("section");
                const list = document.createElement("ul")
                section.classList.add("card")
                list.classList.add("list-group", "thoughts-list")
                promise.then((thoughtsList)=>{
                    thoughtsList.forEach((thought) => {
                        const item = document.createElement("li")
                        const title = document.createElement("p")
                        title.textContent = thought.name
                        item.appendChild(title)
                        item.classList.add("list-group-item", "thoughts-list-item")
                        // event 
                        title.dataset.thoughtId = thought.id
                        title.addEventListener("click", handleItemClick)
                        list.appendChild(item)
                    })
                })
                // 
                section.appendChild(list)
                // 
                return section
            }

            shadowRoot.appendChild(createListSection(getThoughtsList()))
        }
    }
)