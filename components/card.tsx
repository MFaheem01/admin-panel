import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { DollarSign, User, BadgePercent, ShieldCheck } from "lucide-react"

const CardData = [
    {
        id: 1,
        CardTitle: "Total Revenue",
        icon: DollarSign,
        value: "$45,231.89",
        change: "+20.1% from last month"
    },
    {
        id: 2,
        CardTitle: "Subscription",
        icon: User,
        value: "$50,231.89",
        change: "+30.1% from last month"
    },
    {
        id: 3,
        CardTitle: "Sales",
        icon: BadgePercent,
        value: "$60,231.89",
        change: "+10.1% from last month"
    },
    {
        id: 4,
        CardTitle: "Active Now",
        icon: ShieldCheck,
        value: "+ 573",
        change: "+201 since last hour"
    },
]

export function CardDemo() {
    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 justify-content-center align-items-center w-full lg:grid-cols-4 gap-3">
                {CardData.map((CardData) => (
                    <Card key={CardData.id} className="w-100 lg:w-65 max-w-sm max-h-sm">
                        <CardHeader>
                            <CardTitle className="flex justify-between">
                                <span>
                                    {CardData.CardTitle}
                                </span>
                                <span>
                                    <CardData.icon size={16} />
                                </span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col gap-6">
                                <div className="grid">
                                    <h2 className="text-2xl font-bold">{CardData.value}</h2>
                                    <h2 className="text-sm mt-1">{CardData.change}</h2>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </>
    )
}
