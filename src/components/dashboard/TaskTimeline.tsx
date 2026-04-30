import React from "react";
import { Paper, Typography } from "@mui/material";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from "@mui/lab";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useTodoContext } from "../../context/TodoContext";

export const TaskTimeline: React.FC = () => {
  const { todos } = useTodoContext();
  const recentTasks = [...todos].reverse().slice(0, 5);

  if (todos.length === 0) {
    return (
      <Paper variant="outlined" sx={{ p: 3, textAlign: "center" }}>
        <Typography color="text.secondary">
          Brak ostatnich aktywności
        </Typography>
      </Paper>
    );
  }

  return (
    <section aria-labelledby="timeline-title">
      <Paper variant="outlined" sx={{ p: 3, mt: 3 }}>
        <Typography
          id="timeline-title"
          variant="h6"
          gutterBottom
          fontWeight={600}
        >
          Ostatnie zadania
        </Typography>
        <Timeline position="right" sx={{ p: 0 }} role="list">
          {recentTasks.map((todo, index) => (
            <TimelineItem key={todo.id} role="listitem">
              <TimelineOppositeContent
                sx={{ m: "auto 0", flex: 0.2 }}
                align="right"
                variant="body2"
                color="text.secondary"
              >
                {todos.length - index}
              </TimelineOppositeContent>

              <TimelineSeparator>
                <TimelineDot color={todo.completed ? "success" : "primary"}>
                  {todo.completed ? (
                    <CheckCircleIcon fontSize="small" aria-hidden="true" />
                  ) : (
                    <AssignmentIcon fontSize="small" aria-hidden="true" />
                  )}
                </TimelineDot>
                {index < recentTasks.length - 1 && <TimelineConnector />}
              </TimelineSeparator>

              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography
                  variant="body1"
                  component="span"
                  sx={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    color: todo.completed ? "text.disabled" : "text.primary",
                  }}
                >
                  {todo.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {todo.completed ? "Zakończono" : "W kolejce"}
                </Typography>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Paper>
    </section>
  );
};
