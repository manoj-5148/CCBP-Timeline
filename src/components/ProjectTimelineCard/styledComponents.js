import styled from 'styled-components/macro'

export const ProjectCardContainer = styled.div`
width: 100%;
height:100%;
margin-top:7px;
margin-bottom:7px;
`

export const ProjectImage = styled.img`
width:100%;
height:100%
`

export const ProjectTitleAndDurationContainer = styled.div`
display:flex;
flex-direction:column;
justify-content:space-between;
align-items:flex-start;
`
export const ProjectTitle = styled.h1`
color:#171f46;
font-family:"roboto";
font-size:20px;
font-weight:700;
line-height:1.3;
margin:0;
`

export const DurationContainer = styled.div`
display:flex;
justify-content:center;
align-items:center;
`

export const Duration = styled.p`
color : #171f46;
font-family: "roboto";
font-size:12px;
font-weight:600;
line-height:1.2;
margin-left:4px;
`

export const ProjectDescription = styled.p`
color: #1e293b;
font-family: "roboto";
font-size:12px;
line-height:1.5;
margin-top:0;
`

export const VisitLink = styled.p`
color : #0967d2;
text-align : center;
font-family: "roboto";
font-size:14px;
font-weight:600;
line-height:1.2;
margin-top:5px;
text-decoration : none;
`
