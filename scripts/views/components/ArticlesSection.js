window.customElements.define("articles-section",
    class extends HTMLElement {
        constructor(){
            super()
            const template = document.getElementById("game-ui-template")
            const templateContent = template.content
            const shadowRoot = this.attachShadow({mode: "open"})
            shadowRoot.appendChild(templateContent.cloneNode(true))
            const self = this.shadowRoot

            const { getThoughtById, getThoughtsList} = fetchAPI 
            const {dispatch, subscribe, publish, state} = store()
            
            // actions
            function fillSlot({ thoughtData }) {
                const slot = selectSlot()
                const { image, name, id, bonus } = thoughtData
                const infoSection = document.querySelector("info-section").shadowRoot
                const listSection = document.querySelector("list-section").shadowRoot
                // 
                if (!slot) return;
                const item = listSection.querySelector(`p[data-thought-id="${id}"]`)
                const title = self.querySelector(`article[data-slot-id='${slot.dataset.slotId}'] h6`)
                const btn = infoSection.querySelector("button.thought-info-section")
                console.log("slot : ", btn, title, item)
                title.textContent = name
                item.dataset.status = "disabled"
                btn.dataset.thoughtId = ""
                slot.dataset.thoughtId = id
                slot.dataset.bonus = bonus
                slot.style.backgroundColor = `${image}`
                slot.classList.remove("empty")
            }
            /**
             * 
             * @param {Object} thoughtData
             * @param {number} thoughtData.id 
             * @param {string} thoughtData.image 
             * @param {string} thoughtData.name 
             * @param {string} thoughtData.description 
             */
            function emptySlot({ thoughtData }) {
                const id = thoughtData.id
                // 
                if (!id) return
                const slot = self.querySelector(`.thought-slot[data-thought-id="${id}"]`)
                const btn = self.querySelector(`button.forget-thought`)
                const bonus = slot.dataset.bonus
                btn.textContent = "Forget this thought"
                btn.dataset.thoughtId = id
                btn.dataset.bonus = bonus
                slot.dataset.bonus = 0
            }
            function forget({ thoughtData }) {
                const infoSection = document.querySelector("info-section").shadowRoot
                const listSection = document.querySelector("list-section").shadowRoot
                const forgetBtn = self.querySelector("button.forget-thought")
                const id = forgetBtn.dataset.thoughtId
                // 
                if (!id) return
                const slot = self.querySelector(`.thought-slot[data-thought-id="${id}"]`)
                const item = listSection.querySelector(`p[data-thought-id="${id}"]`)
                const title = slot.querySelector(".thought-slot-title > h6")
                const internBtn = infoSection.querySelector("button.thought-info-section")
                forgetBtn.textContent = ""
                internBtn.textContent = ""
                title.textContent = ""
                item.dataset.status = "active"
                forgetBtn.dataset.thoughtId = ""
                forgetBtn.dataset.bonus = 0
                slot.dataset.thoughtId = ""
                slot.style.backgroundColor = ""
                slot.classList.add("empty")
            }

            /**
             * 
             * @param {Event} e 
             * @returns State Update
             */
            function handleSlotClick(e){
                e.preventDefault()
                const id = e.target.dataset.thoughtId
                console.log("id : ", id)
                if (!id) return
                const promise = getThoughtById(id)
                promise.then((info) => {
                    // 
                    if (!info) return
                    publish("emptySlot", dispatch("emptySlot", {...info}))
                })
            }
            /**
             * 
             * @param {Event} e 
             * @returns State Update
             */
            function handleForget(e){
                e.preventDefault()
                const id = e.target.dataset.thoughtId
                const bonus = e.target.dataset.bonus
                // 
                if (!id) return
                publish("forget", dispatch("forget", {id, bonus}))
            }

            function createSlot(){
                const slot = document.createElement("article")
                const span = document.createElement("div")
                const title = document.createElement("h6")
                slot.classList.add("thought-slot")
                span.classList.add("thought-slot-title")
                span.appendChild(title)
                slot.appendChild(span)
                // 
                return slot
            }
            function selectSlot(){
                const slots = Array.from(self.querySelectorAll(".thought-slot.empty"))
                const slot = slots
                    .sort((a, b) => a.dataset.slotId > b.dataset.slotId)
                    .pop()
                    // 
                return slot
            }
            function createSlotSection() {
                const section = document.createElement("section");
                const container = document.createElement("div")
                const forgetBtn = document.createElement("button")
                section.classList.add("card")
                container.classList.add("container", "thought-slots-section")
                forgetBtn.classList.add("btn", "btn-outline-danger", "forget-thought")
                forgetBtn.addEventListener("click", handleForget)
                const slots = []
                for (let i = 0; i < 12; i++) {
                    const slot = createSlot()
                    slot.classList.add("empty")
                    slot.dataset.slotId = i + 1
                    slot.addEventListener("click", handleSlotClick)
                    slots.push(slot)
                    // state.slotsList.push(slot.cloneNode(undefined))
                }
                slots.forEach(slot => container.appendChild(slot))
                section.appendChild(container)
                section.appendChild(forgetBtn)

                subscribe("fillSlot", fillSlot)
                subscribe("emptySlot", emptySlot)
                subscribe("forget", forget)
                // 
                return section
            }
            shadowRoot.appendChild(createSlotSection())
        }
    }
)
    