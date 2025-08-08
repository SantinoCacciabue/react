import React from "react"
import "./App.css"
import { TwitterFollowCard } from "./TwitterFollowCard"

const users = [
    {
        userName: "midudev",
        name: "Miguel Angel Durán",
        initialIsFollowing: true
    },
    {
        userName: "JMilei",
        name: "Javier Milei",
        initialIsFollowing: false
    }

]

export function App() {
    return (
        <section className="App">
            {
                users.map(user => {
                    const { userName, name, initialIsFollowing } = user
                    return (
                        <TwitterFollowCard
                        key={userName}
                            initialIsFollowing={initialIsFollowing} userName={userName}>
                                {name}
                        </TwitterFollowCard>
                    )
                })
            }

        </section>

    )
}