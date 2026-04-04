import { FormArray, FormGroup } from "@angular/forms";
import { AchievementForm, AchievementRequest, HabitCreationRequest, LevelRequest, MissionRequest } from "../interfaces/habit-creation-request";

export class HabitCreationMapper{
    static habitFormToHabitCreationRequest(habitForm: FormGroup):HabitCreationRequest{
        const general=habitForm.get('general') as FormGroup;
        const levelsForm=habitForm.get('levels') as FormGroup;
        const missionsForm=habitForm.get('missions') as FormArray;
        const achievementsForm=habitForm.get('achievements') as FormArray;
        let levels:LevelRequest[]=[];
        let achievements:AchievementRequest[]=[];


        const levelDetails=levelsForm.get('levelDetails') as FormArray; //ESTO ES UN FORMARRAY CON EL NUMERO DE FORMCONTROLS DE NIVELES
        for(let i=0;i<levelDetails.length;i++){
            const levelGroup=levelDetails.at(i);
            let level:LevelRequest={
                name: levelGroup.get('name')?.value,
                levelNumber: i+1,
                description: levelGroup.get('description')?.value,
                missions: [],
                achievements:[],
            }
            levels.push(level);
        }

        console.log(missionsForm);

        for(let l=0;l<missionsForm.length;l++){
            const missionsLevel=missionsForm.at(l) as FormArray; //formarray con las misiones de un nivel

            for(let m=0;m<missionsLevel.length;m++){
                const missionGroup=missionsLevel.at(m);
                let mission:MissionRequest={
                    levelNumber: l+1,
                    name: missionGroup.get('name')?.value,
                    description: missionGroup.get('description')?.value,
                    icon: missionGroup.get('icon')?.value ?? 'check',
                    points: missionGroup.get('points')?.value,
                    type: missionGroup.get('type')?.value ,
                    achievements:[],
                }
                levels.at(l)?.missions.push(mission);
            }

        }

        for(let i=0;i<achievementsForm.length;i++){
            const achievementGroup=achievementsForm.at(i);
            const achievementType=achievementGroup.get('associationType')?.value;
            let achievement:AchievementForm={
                name: achievementGroup.get('name')?.value,
                description: achievementGroup.get('description')?.value,
                icon: achievementGroup.get('icon')?.value,
                type: achievementGroup.get('associationType')?.value,
                level: achievementGroup.get('idLevel')?.value ?? null,
                levelMission: achievementGroup.get('idMissionLevel')?.value ?? null,
                mission: achievementGroup.get('idMission')?.value ?? null
            }
            switch(achievementType){
                case "habit":{
                    achievements.push(achievement);
                    break;
                };
                case "level":{
                    const levelIndex=achievement.level!;
                    levels.at(levelIndex)?.achievements?.push(achievement);
                    break;
                }
                case "mission":{
                    const levelIndex=achievement.levelMission!;
                    const missionIndex=achievement.mission!;
                    levels.at(levelIndex)?.missions.at(missionIndex)?.achievements?.push(achievement);
                    break;
                }
            }
        }

        return {
            name: general.get('name')?.value,
            description: general.get('description')?.value,
            category: general.get('category')?.value,
            color: general.get('color')?.value,
            visibility: general.get('isPublic')?.value,
            levels: levels,
            achievements: achievements,
        }
    }
}