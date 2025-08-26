let state = {
    isFormView : false,
    isDarkmode : false,
    thoughtsList : [],
    slotsList : [],
    thoughtData : {},
    score : 0
}
let observers = {}
// 
function reducer(type, newState){
    switch (type) {
        case "initState" : {
            const [...thoughtsList] = newState
            // 
            return ({...state, thoughtsList})
        }
        case "itemClick" : {
            const {...thoughtData} = newState
            // console.log("state : ", state)
            // 
            return ({...state, thoughtData})
        }
        case "fillSlot" : {
            let score = parseInt(state.score)
            score += parseInt(newState.bonus)
            let [...slotsList] = state.slotsList
            let temp = !(slotsList.includes(parseInt(newState.id)))  
            ? parseInt(newState.id)
            : null
            slotsList = slotsList.map(
                (n) => n === parseInt(newState.id) 
                ? n = temp 
                : n = n
            )
            // console.log("score : ", newState)
            // 
            return ({...state, slotsList, score})
        }
        case "emptySlot" : {
            const {...thoughtData} = newState
            console.log("empty : ", newState)
            // 
            return ({...state, thoughtData})
        }
        case "forget" : {
            let score = state.score
            score = score - parseInt(newState.bonus)
            // console.log("score : ", score)
            // 
            return ({...state, score})
        }
        case "submit" : {
            let [...thoughtsList] = state.thoughtsList
            newState.id += thoughtsList.length 
            thoughtsList.push(newState)
            // 
            return ({...state, thoughtsList})
        }
        case "progress" : {
            // 
            // 
            return ({...state,})
        }
    }
}

function store(){
    /**
     * 
     * @param {string} type type of action
     * @param {object} data 
     * @returns 
     */
    function dispatch(type, data){
        const newState = reducer(type, data)
        state = newState
        return state
    }
    // 
    function subscribe(type, subscriber){
        if (!observers[type]) {
            observers[type] = []
        }
        observers[type].push(subscriber)
    }
    // 
    // function unsubscribe(action){
    //     if (!observers[action] || observers[action].length < 3) return
    //     const func = observers[action].shift()
    // }
    // 
    function publish(type, newState){
        if (!observers[type]) return
        observers[type].forEach(observer => observer(newState))
    }
    // 
    return { publish, subscribe, dispatch, state }
}