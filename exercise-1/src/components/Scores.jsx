function Scores({courseName, courseResults}){
    return (
        <>
            <h1>{courseName}</h1>
            <table>
                <thead>
                <tr>
                    <th>First name</th>
                    <th>Last name</th>
                    <th>Score</th>
                </tr>
                </thead>
                <tbody>
                {courseResults.map((data) => 
                    <tr>
                        <td>{data.firstName}</td>
                        <td>{data.lastName}</td>
                        <td className={data.score < 50 ? 'warning' : ''}>{data.score}</td>
                    </tr>
                )}
                </tbody>
            </table>
            <div className="statistics">
                <Statistic courseResults={courseResults}/>
            </div>
        </>
    );
}

function Statistic({courseResults}){
    const scoreList = courseResults.map(student => student.score);
    const average = (scoreList.reduce((sum, score) => sum + score, 0) / scoreList.length).toFixed(2);
    const min = Math.min(...scoreList);
    const max = Math.max(...scoreList);
    return (
        <>
            <table>
                <thead>
                <tr>
                    <th>AVERAGE</th>
                    <th>MIN</th>
                    <th>MAX</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td>{average}</td>
                    <td>{min}</td>
                    <td>{max}</td>
                </tr>
                </tbody>
            </table>
        </>
    );
}

export default Scores;