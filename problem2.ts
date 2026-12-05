import * as fs from 'fs';

function solve() {
    const input = fs.readFileSync("test.txt", "utf8");
    const splitInput: string[] = input.replace(/[\[\]]/g, "").split(/[\s]+/);
    const numSet = new Set<number>();
    const queue: number[] = [0]
    while(queue.length > 0) {
        const curr = queue.pop() || 0
        if(numSet.has(curr)) {
            continue
        }
        numSet.add(curr)
        for(const press of splitInput) {
            const temp  = pressButton(curr, press)
            if(temp < 10000) {
                // If more than 4 digits, don't do anything
                queue.push(temp)
            }
        }
    }

    let sum = 0;
    for(const num of numSet) {
        sum += num
    }
    console.log(sum);
}

function pressButton(curr: number, button: string): number {
    if(button[0] === "*") {
        return curr * parseInt(button.substring(1))
    } else if(button[0] === "/") {
        return Math.floor(curr / parseInt(button.substring(1)))
    } else if(button[0] === "o") {
        return parseInt(curr.toString(8))
    } else if(button[0] === "b") {
        return Math.floor(curr / 10)
    } else if(button[1] === "-") {
        return parseInt(curr.toString().replace(new RegExp(button[0], "g"), button[3]))
    } else {
        return (curr * 10) + parseInt(button[0])
    }
}

solve();
