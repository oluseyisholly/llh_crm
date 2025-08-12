import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "../../../packages/card";

export type statProp = {
  id: string
  title: string;
  total: string;
};

function StatCard({ stat, className }: { stat: statProp[]; className: string }) {
  return (
    <div className={` ${className}`}>
      {stat.map((c) => (
        <Card className="p-5 flex flex-col justify-center gap-2" key={c.id}>
          <CardHeader className="p-0">
            <CardDescription className="text-[14px]  font-semibold text-black">
              {c.title}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-[24px] p-0 font-bold text-black">
            {c.total}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default StatCard;
