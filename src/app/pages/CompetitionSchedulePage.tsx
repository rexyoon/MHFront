import { useState } from "react";
import { Calendar, Plus, Download } from "lucide-react";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";

interface Competition {
  id: string;
  date: Date;
  name: string;
  location: string;
  month: number;
}

const competitions: Competition[] = [
  { id: "1", date: new Date(2026, 2, 15), name: "서울 바디빌딩 챔피언십", location: "올림픽공원 체조경기장", month: 3 },
  { id: "2", date: new Date(2026, 3, 20), name: "전국 피지크 대회", location: "킨텍스", month: 4 },
  { id: "3", date: new Date(2026, 4, 10), name: "인천 머슬마니아", location: "인천 남동체육관", month: 5 },
  { id: "4", date: new Date(2026, 5, 5), name: "부산 클래식 피지크", location: "BEXCO", month: 6 },
  { id: "5", date: new Date(2026, 6, 12), name: "대전 보디빌딩 페스티벌", location: "대전컨벤션센터", month: 7 },
  { id: "6", date: new Date(2026, 7, 25), name: "광주 피트니스 챔피언십", location: "김대중컨벤션센터", month: 8 },
  { id: "7", date: new Date(2026, 8, 8), name: "전국 체전 보디빌딩", location: "잠실실내체육관", month: 9 },
  { id: "8", date: new Date(2026, 9, 18), name: "코리아 그랑프리", location: "올림픽공원", month: 10 },
  { id: "9", date: new Date(2026, 10, 22), name: "서울 머슬콘테스트", location: "고척돔", month: 11 },
  { id: "10", date: new Date(2026, 11, 6), name: "연말 챔피언십", location: "COEX", month: 12 },
];

export function CompetitionSchedulePage() {
  const [selectedCompetitions, setSelectedCompetitions] = useState<string[]>([]);
  const today = new Date();

  const toggleCompetition = (id: string) => {
    setSelectedCompetitions((prev) =>
      prev.includes(id) ? prev.filter((cId) => cId !== id) : [...prev, id]
    );
  };

  const calculateDDay = (date: Date) => {
    const diff = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return `D+${Math.abs(diff)}`;
    if (diff === 0) return "D-Day";
    return `D-${diff}`;
  };

  const addToCalendar = () => {
    const selected = competitions.filter((comp) => selectedCompetitions.includes(comp.id));
    
    if (selected.length === 0) {
      alert("달력에 추가할 대회를 선택해주세요.");
      return;
    }

    // ICS 파일 생성
    let icsContent = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Monster House//Competition Schedule//KR\n";

    selected.forEach((comp) => {
      const startDate = comp.date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      icsContent += `BEGIN:VEVENT\n`;
      icsContent += `DTSTART:${startDate}\n`;
      icsContent += `SUMMARY:${comp.name}\n`;
      icsContent += `DESCRIPTION:${comp.name} - ${comp.location}\n`;
      icsContent += `LOCATION:${comp.location}\n`;
      icsContent += `END:VEVENT\n`;
    });

    icsContent += "END:VCALENDAR";

    // 다운로드
    const blob = new Blob([icsContent], { type: "text/calendar" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "competition-schedule.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const months = [
    "1월", "2월", "3월", "4월", "5월", "6월",
    "7월", "8월", "9월", "10월", "11월", "12월"
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-12">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-4 text-primary">대회 일정</h1>
          <p className="text-xl text-muted-foreground">
            2026년 바디빌딩 대회 일정을 확인하고 캘린더에 저장하세요
          </p>
        </div>

        {/* 선택된 대회 정보 및 저장 버튼 */}
        {selectedCompetitions.length > 0 && (
          <div className="mb-8 p-6 bg-accent/10 border-2 border-accent rounded-lg">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-lg mb-2">
                  <span className="font-semibold">{selectedCompetitions.length}개</span> 대회가 선택되었습니다
                </p>
                <div className="flex flex-wrap gap-2">
                  {competitions
                    .filter((comp) => selectedCompetitions.includes(comp.id))
                    .map((comp) => (
                      <span key={comp.id} className="bg-accent text-white px-3 py-1 rounded-full text-sm">
                        {comp.name} ({calculateDDay(comp.date)})
                      </span>
                    ))}
                </div>
              </div>
              <Button
                onClick={addToCalendar}
                className="bg-primary hover:bg-primary/90 text-white"
              >
                <Download className="mr-2 h-4 w-4" />
                캘린더에 저장
              </Button>
            </div>
          </div>
        )}

        {/* 월별 달력 그리드 */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {months.map((month, index) => {
            const monthCompetitions = competitions.filter((comp) => comp.month === index + 1);
            
            return (
              <div key={month} className="bg-white rounded-lg shadow-lg p-6 border-2 border-gray-100 hover:border-accent transition-colors">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-primary">
                  <Calendar className="h-5 w-5 text-primary" />
                  <h3 className="text-xl text-primary">{month}</h3>
                </div>

                {monthCompetitions.length > 0 ? (
                  <div className="space-y-4">
                    {monthCompetitions.map((comp) => (
                      <div
                        key={comp.id}
                        className="p-4 bg-gray-50 rounded-lg hover:bg-accent/5 transition-colors cursor-pointer"
                        onClick={() => toggleCompetition(comp.id)}
                      >
                        <div className="flex items-start gap-3">
                          <Checkbox
                            checked={selectedCompetitions.includes(comp.id)}
                            onCheckedChange={() => toggleCompetition(comp.id)}
                            className="mt-1"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-semibold text-accent">
                                {calculateDDay(comp.date)}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {comp.date.getDate()}일
                              </span>
                            </div>
                            <h4 className="font-medium mb-1 text-sm">{comp.name}</h4>
                            <p className="text-xs text-muted-foreground">{comp.location}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    예정된 대회가 없습니다
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 안내 메시지 */}
        <div className="mt-12 p-6 bg-primary/5 rounded-lg text-center">
          <p className="text-muted-foreground">
            💡 원하는 대회를 선택하고 '캘린더에 저장' 버튼을 클릭하면 ICS 파일이 다운로드됩니다.
            <br />
            다운로드한 파일을 구글 캘린더, 아이폰 캘린더 등에서 열어 일정을 추가하세요.
          </p>
        </div>
      </div>
    </div>
  );
}
