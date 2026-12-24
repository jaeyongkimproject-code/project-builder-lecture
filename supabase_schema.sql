-- Supabase SQL Schema for Resume Data
create table if not exists resumes (
    id serial primary key,
    title varchar(255) not null,
    tagline varchar(255),
    description text,
    personal_info jsonb,
    edu_info jsonb,
    tech_stack jsonb,
    projects jsonb,
    cover_letter jsonb,
    updated_at timestamp default now()
);

-- Insert initial sample data corresponding to Kim Jaeyong's resume
insert into resumes (title, tagline, description, personal_info, edu_info, tech_stack, projects, cover_letter)
values (
    '반복 업무 자동화와 효율성을 극대화하는 엔지니어 김재용입니다.',
    'RPA Designer & Backend Engineer',
    'EAI 시스템 연계 및 RPA 자동화 개발 경험을 바탕으로 시스템 간 데이터 통합과 업무 프로세스 효율화를 수행합니다.',
    '{"name": "김재용", "birth": "1994.02.17", "phone": "010-4662-6492", "email": "jae-yong@naver.com", "address": "경기도 부천시"}',
    '{"school": "목원대학교 컴퓨터공학부 졸업 (학점 3.93/4.5)", "military": "군필 (운전병 복무, 2014.01~2015.10)"}',
    '{"backend": "TIBCO BW, Java, JSP, Spring, 리눅스 Shell", "frontend": "JavaScript, DOM/CSS", "scm": "Git"}',
    '[{"name": "현대백화점 차세대카드 EAI 시스템 연결 개발", "period": "2022.12 ~ 2023.12", "members": "5명", "tasks": ["대내/대외/MCI 이기종 시스템 데이터 및 서비스 연계 개발", "EIMS 등록/배포 인터페이스 개발", "SSL 인증서 발급 및 리눅스 배포 Shell 작성"]}]',
    '{"motivation": "RPA를 통한 반복 업무 자동화 및 생산성 극대화 도구 학습", "competency": "EAI 프로젝트를 통한 타 시스템 간 통합 및 자동화 성공 경험", "personality": "높은 책임감으로 TIBCO 솔루션을 번역기로 극복하여 데드라인 엄수"}'
) on conflict do nothing;
