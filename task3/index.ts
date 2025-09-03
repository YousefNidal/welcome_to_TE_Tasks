interface BallonI {
    id: number
    isPublic: boolean
}

/**
 * @description имитация fetch. возвращает количество шариков
 * @param {Number} id ID шарика по цвету
 * @returns {Number} количество шариков
 * @example const res = await fetchBallonAmount(202);
 */
async function fetchBallonAmount(id: BallonI['id']): Promise<number> {
    const RANDOM_TIMEOUT: number = Math.ceil(Math.random() * 10000); 
    const RANDOM_AMOUNT: number = Math.ceil(Math.random() * id); 

    return new Promise(resolve => setTimeout(() => resolve(RANDOM_AMOUNT), RANDOM_TIMEOUT));
}


const BALLONS: { [key: string]: BallonI } = {
    red: {
        id: 202,
        isPublic: true,
    },
    blue: {
        id: 356,
        isPublic: false,
    },
    yellow: {
        id: 451,
        isPublic: false,
    },
    black: {
        id: 35,
        isPublic: true,
    },
    green: {
        id: 191,
        isPublic: true,
    },
    white: {
        id: 911,
        isPublic: true,
    },
};


async function getTotalPublicBallons(): Promise<number> {
    const publicBallons = Object.values(BALLONS).filter(ballon => ballon.isPublic);
    
    const promises = publicBallons.map(ballon => fetchBallonAmount(ballon.id));
    
 
    const amounts = await Promise.all(promises);
    

    return amounts.reduce((total, amount) => total + amount, 0);
}


getTotalPublicBallons().then(total => {
    console.log(`Общее количество публичных шариков: ${total}`);
});